import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./PublicRoute";
import AuthLayout from "../components/layouts/AuthLayout";

const Home = lazy(() => import("../pages/home/page"));
const Dashboard = lazy(() => import("../pages/dashboard/page"));
const Challenges = lazy(() => import("../pages/challenges/page"));
const ChallengeDetails = lazy(() => import("../pages/challenge-details/page.jsx"));
const Progress = lazy(() => import("../pages/progress/page"));
const Tracker = lazy(() => import("../pages/tracker/page"));
const Profile = lazy(() => import("../pages/profile/page"));
const Login = lazy(() => import("../pages/auth/login/page"));
const Register = lazy(() => import("../pages/auth/register/page"));
const ForgotPassword = lazy(() => import("../pages/auth/forgot-password/page"));
const EmailVerify = lazy(() => import("../pages/auth/email-verify/page.jsx"));
const Completion = lazy(() => import("../pages/completion/page"));
const NotFound = lazy(() => import("../pages/NotFound"));

export default function AppRouter() {
    return (
        <Routes>
            {/* PUBLIC ROUTES */}
            <Route element={<PublicRoute />}>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/email-verify" element={<EmailVerify />} />
            </Route>

            {/* PRIVATE ROUTES */}
            <Route element={<PrivateRoute />}>
                <Route path="/dashboard" element={<AuthLayout><Dashboard /></AuthLayout>} />
                <Route path="/challenges" element={<AuthLayout><Challenges /></AuthLayout>} />
                <Route path="/challenges/:id" element={<AuthLayout><ChallengeDetails /></AuthLayout>} />
                <Route path="/progress" element={<AuthLayout><Progress /></AuthLayout>} />
                <Route path="/tracker" element={<AuthLayout><Tracker /></AuthLayout>} />
                <Route path="/profile" element={<AuthLayout><Profile /></AuthLayout>} />
                <Route path="/completion" element={<AuthLayout><Completion /></AuthLayout>} />
            </Route>

            {/* NOT FOUND */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
