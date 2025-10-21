import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "../../../components/base/Card.jsx";
import Button from "../../../components/base/Button.jsx";
import { loginRequest } from "./requests";

export default function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const motivationalQuotes = [
        "Intizom - maqsad va muvaffaqiyat o'rtasidagi ko'prik.",
        "Har kuni kichik sa'y-harakatlar katta natijalarga olib keladi.",
        "Intizom og'irligi gramm, pushaymon bo'lish og'irligi tonna.",
        "Chempionlar ringda emas, mashg'ulotlarda shakllanadi.",
    ];

    const todaysQuote =
        motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.email || !formData.password) {
            setError("Barcha maydonlarni to‘ldiring");
            return;
        }

        if (!formData.email.includes("@")) {
            setError("To‘g‘ri email manzilini kiriting");
            return;
        }

        setIsLoading(true);
        try {
            await loginRequest(formData.email, formData.password);
            navigate("/dashboard");
        } catch (err) {
            setError(err.message || "Login muvaffaqiyatsiz");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                {/* Logo and Title */}
                <div className="text-center mb-6 md:mb-8">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <i className="ri-sword-line text-white text-2xl md:text-3xl"></i>
                    </div>
                    <h1
                        className="text-2xl md:text-3xl font-bold text-white mb-2"
                        style={{ fontFamily: '"Pacifico", serif' }}
                    >
                        Temir Intizom
                    </h1>
                    <p className="text-white/60 text-sm md:text-base">Intizom - Erkinlik</p>
                </div>

                {/* Motivational Quote */}
                <Card className="mb-6 text-center">
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <i className="ri-double-quotes-l text-cyan-400 text-lg md:text-xl"></i>
                        <span className="text-white/80 text-sm md:text-base font-medium">
              Bugungi Ilhom
            </span>
                    </div>
                    <p className="text-white/90 italic text-sm md:text-base">
                        {todaysQuote}
                    </p>
                </Card>

                {/* Login Form */}
                <Card>
                    <div className="text-center mb-6">
                        <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
                            Xush Kelibsiz
                        </h2>
                        <p className="text-white/70 text-sm md:text-base">
                            Hisobingizga kiring va intizomli hayotni boshlang
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                        {/* Email Input */}
                        <div>
                            <label className="block text-white/80 text-sm font-medium mb-2">
                                Email
                            </label>
                            <div className="relative">
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                    className="w-full px-4 py-3 pl-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm md:text-base"
                                    placeholder="email@example.com"
                                    disabled={isLoading}
                                />
                                <i className="ri-mail-line absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60"></i>
                            </div>
                        </div>

                        {/* Password Input */}
                        <div>
                            <label className="block text-white/80 text-sm font-medium mb-2">
                                Parol
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={formData.password}
                                    onChange={(e) =>
                                        setFormData({ ...formData, password: e.target.value })
                                    }
                                    className="w-full px-4 py-3 pl-12 pr-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm md:text-base"
                                    placeholder="Parolingizni kiriting"
                                    disabled={isLoading}
                                />
                                <i className="ri-lock-line absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60"></i>
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white cursor-pointer"
                                >
                                    <i
                                        className={
                                            showPassword ? "ri-eye-off-line" : "ri-eye-line"
                                        }
                                    ></i>
                                </button>
                            </div>
                        </div>

                        {/* Forgot Password Link */}
                        <div className="text-right">
                            <Link
                                to="/forgot-password"
                                className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm"
                            >
                                Parolni unutdingizmi?
                            </Link>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3">
                                <div className="flex items-center gap-2">
                                    <i className="ri-error-warning-line text-red-400"></i>
                                    <span className="text-red-300 text-sm">{error}</span>
                                </div>
                            </div>
                        )}

                        {/* Login Button */}
                        <Button
                            type="submit"
                            variant="primary"
                            className="w-full"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <i className="ri-loader-4-line animate-spin"></i>
                                    Kirilmoqda...
                                </>
                            ) : (
                                <>
                                    <i className="ri-login-box-line"></i>
                                    Kirish
                                </>
                            )}
                        </Button>

                        {/* Register Link */}
                        <div className="text-center pt-4 border-t border-white/10">
                            <p className="text-white/70 text-sm md:text-base">
                                Hisobingiz yo‘qmi?{" "}
                                <Link
                                    to="/register"
                                    className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
                                >
                                    Ro‘yxatdan o‘ting
                                </Link>
                            </p>
                        </div>
                    </form>
                </Card>

                {/* Features Preview */}
                <Card className="mt-6">
                    <h3 className="text-white font-medium mb-3 text-center text-sm md:text-base">
                        Nima Kutmoqda?
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="space-y-2">
                            <i className="ri-trophy-line text-cyan-400 text-xl md:text-2xl"></i>
                            <p className="text-white/70 text-xs md:text-sm">Challenge'lar</p>
                        </div>
                        <div className="space-y-2">
                            <i className="ri-bar-chart-line text-emerald-400 text-xl md:text-2xl"></i>
                            <p className="text-white/70 text-xs md:text-sm">Progress</p>
                        </div>
                        <div className="space-y-2">
                            <i className="ri-fire-line text-orange-400 text-xl md:text-2xl"></i>
                            <p className="text-white/70 text-xs md:text-sm">Streak</p>
                        </div>
                        <div className="space-y-2">
                            <i className="ri-medal-line text-yellow-400 text-xl md:text-2xl"></i>
                            <p className="text-white/70 text-xs md:text-sm">Yutuqlar</p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
