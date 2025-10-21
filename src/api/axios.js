import axios from "axios";

const API = axios.create({
    baseURL: "https://challange-tracker-backend-noe4.vercel.app/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// 🔐 Request Interceptor
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("access_token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// 🚨 Response Interceptor
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Token noto‘g‘ri yoki muddati o‘tgan bo‘lsa → login sahifasiga yo‘naltirish
            localStorage.removeItem("access_token");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export default API;
