import { Navigate, Outlet } from "react-router-dom";

export default function PrivateRoute() {
    const token = localStorage.getItem("access_token");

    // Token bo‘lmasa → login sahifasiga yo‘naltiradi
    return token ? <Outlet /> : <Navigate to="/login" replace />;
}
