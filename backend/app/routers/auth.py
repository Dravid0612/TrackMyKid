from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from postgrest.exceptions import APIError

from ..database import get_db

router = APIRouter(tags=["Authentication"])


class LoginRequest(BaseModel):
    email: str
    password: str


@router.post("/login")
def login(request: LoginRequest):
    db = get_db()

    try:
        response = db.table("app_users").select("*").eq("email", request.email).execute()
    except APIError as exc:
        if exc.code == "PGRST205":
            raise HTTPException(
                status_code=500,
                detail="Database table 'app_users' does not exist. Create it in Supabase."
            ) from exc

        raise HTTPException(
            status_code=500,
            detail=f"Database error while logging in: {exc.message}"
        ) from exc

    if not response.data:
        raise HTTPException(status_code=400, detail="User not found")

    user = response.data[0]

    # In production use hashed passwords (bcrypt/argon2) instead of plain text.
    if user["password"] != request.password:
        raise HTTPException(status_code=400, detail="Invalid password")

    return {"access_token": "fake-jwt-token", "role": user["role"], "user_id": user["id"]}
