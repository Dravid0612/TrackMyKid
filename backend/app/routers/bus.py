from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from postgrest.exceptions import APIError

from ..database import get_db

router = APIRouter(tags=["Bus"])


class LocationUpdate(BaseModel):
    latitude: float
    longitude: float


@router.post("/bus/update-location")
def update_location(loc: LocationUpdate):
    db = get_db()
    data = {"latitude": loc.latitude, "longitude": loc.longitude}

    try:
        db.table("bus_location").update(data).eq("id", 1).execute()
        return {"status": "success"}
    except APIError as exc:
        raise HTTPException(status_code=500, detail=f"Database error: {exc.message}") from exc


@router.get("/bus/location")
def get_location():
    db = get_db()

    try:
        response = db.table("bus_location").select("*").eq("id", 1).execute()
    except APIError as exc:
        raise HTTPException(status_code=500, detail=f"Database error: {exc.message}") from exc

    if response.data:
        return response.data[0]

    return {"latitude": 0, "longitude": 0}
