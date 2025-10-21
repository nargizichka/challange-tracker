import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import AppRouter from "./config.jsx";

let navigateResolver;

export const navigatePromise = new Promise((resolve) => {
    navigateResolver = resolve;
});

export function AppRoutes() {
    const navigate = useNavigate();

    useEffect(() => {
        window.REACT_APP_NAVIGATE = navigate;
        navigateResolver(window.REACT_APP_NAVIGATE);
    }, [navigate]);

    return <AppRouter />;
}
