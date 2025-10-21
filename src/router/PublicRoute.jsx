import { Navigate, Outlet } from "react-router-dom";

export default function PublicRoute() {
    const token = localStorage.getItem("access_token");

    // Agar token bo‘lsa → dashboardga yo‘naltiradi
    return token ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
