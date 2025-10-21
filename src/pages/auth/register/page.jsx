import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "../../../components/base/Card.jsx";
import Button from "../../../components/base/Button.jsx";
import { registerUser } from "./requests.js";

export default function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        gender: "",
        birthday: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [apiError, setApiError] = useState("");

    const motivationalQuotes = [
        "Har bir katta sayohat bitta qadam bilan boshlanadi.",
        "Bugun sizning yangi hayotingiz boshlanadi.",
        "Intizom - eng katta investitsiya.",
        "Muvaffaqiyat yo'lida birinchi qadam eng muhim.",
    ];
    const todaysQuote =
        motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) newErrors.fullName = "To‘liq ismni kiriting";
        if (!formData.email) newErrors.email = "Email manzilini kiriting";
        else if (!formData.email.includes("@"))
            newErrors.email = "To‘g‘ri email manzilini kiriting";

        if (!formData.password) newErrors.password = "Parolni kiriting";
        else if (formData.password.length < 6)
            newErrors.password = "Parol kamida 6 ta belgidan iborat bo‘lishi kerak";

        if (!formData.confirmPassword)
            newErrors.confirmPassword = "Parolni tasdiqlang";
        else if (formData.password !== formData.confirmPassword)
            newErrors.confirmPassword = "Parollar mos kelmaydi";

        if (!formData.gender) newErrors.gender = "Jinsni tanlang";
        if (!formData.birthday) newErrors.birthday = "Tug‘ilgan sanani kiriting";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsLoading(true);
        setApiError("");

        try {
            const payload = {
                fullName: formData.fullName,
                email: formData.email,
                password: formData.password,
                gender: formData.gender.toLowerCase(),
                birthday: formData.birthday,
            };

            const data = await registerUser(payload);

            // Tokenni saqlaymiz
            localStorage.setItem("access_token", data.access_token);

            // Keyingi sahifaga o'tamiz
            navigate(`/email-verify?email=${encodeURIComponent(formData.email)}`);
        } catch (err) {
            setApiError(err.message || "Ro‘yxatdan o‘tishda xatolik yuz berdi.");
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
                    <p className="text-white/60 text-sm md:text-base">
                        Intizomli Hayotni Boshlang
                    </p>
                </div>

                {/* Motivational Quote */}
                <Card className="mb-6 text-center">
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <i className="ri-rocket-line text-cyan-400 text-lg md:text-xl"></i>
                        <span className="text-white/80 text-sm md:text-base font-medium">
              Yangi Boshlanish
            </span>
                    </div>
                    <p className="text-white/90 italic text-sm md:text-base">
                        {todaysQuote}
                    </p>
                </Card>

                {/* Register Form */}
                <Card>
                    <div className="text-center mb-6">
                        <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
                            Ro'yxatdan O'ting
                        </h2>
                        <p className="text-white/70 text-sm md:text-base">
                            Intizomli hayot uchun birinchi qadamni tashlang
                        </p>
                    </div>

                    {apiError && (
                        <div className="bg-red-500/10 text-red-400 text-sm text-center py-2 px-4 rounded-lg mb-4 border border-red-400/20">
                            {apiError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Full Name */}
                        <InputField
                            label="To'liq Ism"
                            icon="ri-user-line"
                            value={formData.fullName}
                            onChange={(v) => setFormData({ ...formData, fullName: v })}
                            error={errors.fullName}
                            disabled={isLoading}
                            placeholder="Ismingizni kiriting"
                        />

                        {/* Email */}
                        <InputField
                            label="Email"
                            icon="ri-mail-line"
                            value={formData.email}
                            onChange={(v) => setFormData({ ...formData, email: v })}
                            error={errors.email}
                            disabled={isLoading}
                            placeholder="email@example.com"
                        />

                        {/* Gender */}
                        <div>
                            <label className="block text-white/80 text-sm font-medium mb-2">
                                Jins
                            </label>
                            <div className="relative">
                                <select
                                    value={formData.gender}
                                    onChange={(e) =>
                                        setFormData({ ...formData, gender: e.target.value })
                                    }
                                    className={`w-full px-4 py-3 pl-12 pr-8 bg-white/10 border rounded-xl text-white focus:outline-none transition-colors text-sm md:text-base ${
                                        errors.gender
                                            ? "border-red-500/50 focus:border-red-400"
                                            : "border-white/20 focus:border-cyan-400"
                                    }`}
                                    disabled={isLoading}
                                >
                                    <option value="" className="bg-slate-800">
                                        Jinsni tanlang
                                    </option>
                                    <option value="Male" className="bg-slate-800">
                                        Erkak
                                    </option>
                                    <option value="Female" className="bg-slate-800">
                                        Ayol
                                    </option>
                                    <option value="Other" className="bg-slate-800">
                                        Boshqa
                                    </option>
                                </select>
                                <i className="ri-user-3-line absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60"></i>
                            </div>
                            {errors.gender && (
                                <p className="text-red-400 text-xs mt-1">{errors.gender}</p>
                            )}
                        </div>

                        {/* Birthday */}
                        <InputField
                            label="Tug‘ilgan Sana"
                            type="date"
                            icon="ri-calendar-line"
                            value={formData.birthday}
                            onChange={(v) => setFormData({ ...formData, birthday: v })}
                            error={errors.birthday}
                            disabled={isLoading}
                        />

                        {/* Password */}
                        <PasswordField
                            label="Parol"
                            value={formData.password}
                            onChange={(v) => setFormData({ ...formData, password: v })}
                            error={errors.password}
                            disabled={isLoading}
                            showPassword={showPassword}
                            toggle={() => setShowPassword(!showPassword)}
                        />

                        {/* Confirm Password */}
                        <PasswordField
                            label="Parolni Tasdiqlash"
                            value={formData.confirmPassword}
                            onChange={(v) =>
                                setFormData({ ...formData, confirmPassword: v })
                            }
                            error={errors.confirmPassword}
                            disabled={isLoading}
                            showPassword={showConfirmPassword}
                            toggle={() => setShowConfirmPassword(!showConfirmPassword)}
                        />

                        <Button type="submit" variant="primary" className="w-full" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <i className="ri-loader-4-line animate-spin"></i> Ro'yxatdan o'tilmoqda...
                                </>
                            ) : (
                                <>
                                    <i className="ri-user-add-line"></i> Ro'yxatdan O'tish
                                </>
                            )}
                        </Button>

                        <div className="text-center pt-4 border-t border-white/10">
                            <p className="text-white/70 text-sm md:text-base">
                                Hisobingiz bormi?{" "}
                                <Link
                                    to="/login"
                                    className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
                                >
                                    Kirish
                                </Link>
                            </p>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
}

/* 🔹 Helper components */
function InputField({ label, icon, value, onChange, error, disabled, ...props }) {
    return (
        <div>
            <label className="block text-white/80 text-sm font-medium mb-2">{label}</label>
            <div className="relative">
                <input
                    {...props}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={`w-full px-4 py-3 pl-12 bg-white/10 border rounded-xl text-white placeholder-white/50 focus:outline-none transition-colors text-sm md:text-base ${
                        error ? "border-red-500/50 focus:border-red-400" : "border-white/20 focus:border-cyan-400"
                    }`}
                    disabled={disabled}
                />
                <i className={`${icon} absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60`}></i>
            </div>
            {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
        </div>
    );
}

function PasswordField({ label, value, onChange, error, disabled, showPassword, toggle }) {
    return (
        <div>
            <label className="block text-white/80 text-sm font-medium mb-2">{label}</label>
            <div className="relative">
                <input
                    type={showPassword ? "text" : "password"}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={`w-full px-4 py-3 pl-12 pr-12 bg-white/10 border rounded-xl text-white placeholder-white/50 focus:outline-none transition-colors text-sm md:text-base ${
                        error ? "border-red-500/50 focus:border-red-400" : "border-white/20 focus:border-cyan-400"
                    }`}
                    disabled={disabled}
                />
                <i className="ri-lock-line absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60"></i>
                <button
                    type="button"
                    onClick={toggle}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white cursor-pointer"
                >
                    <i className={showPassword ? "ri-eye-off-line" : "ri-eye-line"}></i>
                </button>
            </div>
            {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
        </div>
    );
}
