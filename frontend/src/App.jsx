import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import CursorTail from "./components/CursorTail";
import { AuthProvider } from "./context/AuthContext";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white cursor-none overflow-hidden">
      {/* 1. Router must be the top-most wrapper */}
      <BrowserRouter>
      
        {/* 2. AuthProvider is inside Router so it can use 'navigate' */}
        <AuthProvider>
            
            {/* 3. Global Visual Effects */}
            <CursorTail />
            
            {/* 4. The Routes */}
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/parent" element={<ParentDashboard />} />
            </Routes>
            
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}