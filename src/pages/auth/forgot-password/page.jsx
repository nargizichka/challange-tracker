
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../../components/base/Card.jsx';
import Button from '../../../components/base/Button.jsx';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isEmailSent, setIsEmailSent] = useState(false);
    const [error, setError] = useState('');

    const motivationalQuotes = [
        "Har qanday muammo uchun yechim mavjud.",
        "Qiyinchiliklar bizni kuchliroq qiladi.",
        "Bugun yangi boshlanish kuni.",
        "Muvaffaqiyat yo'lida to'siqlar tabiiy."
    ];

    const todaysQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email) {
            setError('Email manzilini kiriting');
            return;
        }

        if (!email.includes('@')) {
            setError('To\'g\'ri email manzilini kiriting');
            return;
        }

        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsEmailSent(true);
        }, 2000);
    };

    if (isEmailSent) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
                <div className="max-w-md w-full">
                    <Card className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <i className="ri-mail-check-line text-white text-2xl"></i>
                        </div>

                        <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">Email Yuborildi!</h1>

                        <p className="text-white/70 mb-6 text-sm md:text-base">
                            <strong className="text-cyan-400">{email}</strong> manziliga parolni tiklash uchun havola yuborildi.
                        </p>

                        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4 mb-6">
                            <h3 className="text-cyan-400 font-medium mb-2 text-sm md:text-base">Keyingi qadamlar:</h3>
                            <ul className="text-white/70 text-xs md:text-sm space-y-1 text-left">
                                <li>1. Email qutingizni tekshiring</li>
                                <li>2. Spam papkasini ham ko'ring</li>
                                <li>3. Havolani bosing va yangi parol o'rnating</li>
                                <li>4. Yangi parol bilan tizimga kiring</li>
                            </ul>
                        </div>

                        <div className="space-y-3">
                            <Button variant="primary" className="w-full" onClick={() => window.location.reload()}>
                                <i className="ri-refresh-line"></i>
                                Qayta Yuborish
                            </Button>

                            <Link to="/login">
                                <Button variant="secondary" className="w-full">
                                    <i className="ri-arrow-left-line"></i>
                                    Kirish Sahifasiga Qaytish
                                </Button>
                            </Link>
                        </div>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                {/* Logo and Title */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <i className="ri-sword-line text-white text-2xl"></i>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white mb-2" style={{ fontFamily: '"Pacifico", serif' }}>
                        Temir Intizom
                    </h1>
                    <p className="text-white/60 text-sm md:text-base">Parolni Tiklash</p>
                </div>

                {/* Motivational Quote */}
                <Card className="mb-6 text-center">
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <i className="ri-lightbulb-line text-yellow-400 text-lg"></i>
                        <span className="text-white/80 text-sm md:text-base font-medium">Bugungi Ilhom</span>
                    </div>
                    <p className="text-white/90 italic text-sm md:text-base">{todaysQuote}</p>
                </Card>

                {/* Forgot Password Form */}
                <Card>
                    <div className="text-center mb-6">
                        <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Parolni Unutdingizmi?</h2>
                        <p className="text-white/70 text-sm md:text-base">
                            Email manzilingizni kiriting, sizga parolni tiklash uchun havola yuboramiz.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email Input */}
                        <div>
                            <label className="block text-white/80 text-sm font-medium mb-2">Email Manzil</label>
                            <div className="relative">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-3 pl-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm md:text-base"
                                    placeholder="email@example.com"
                                    disabled={isLoading}
                                />
                                <i className="ri-mail-line absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60"></i>
                            </div>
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

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            variant="primary"
                            className="w-full"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <i className="ri-loader-4-line animate-spin"></i>
                                    Yuborilmoqda...
                                </>
                            ) : (
                                <>
                                    <i className="ri-send-plane-line"></i>
                                    Tiklash Havolasini Yuborish
                                </>
                            )}
                        </Button>

                        {/* Back to Login */}
                        <div className="text-center">
                            <Link
                                to="/login"
                                className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm md:text-base inline-flex items-center gap-2"
                            >
                                <i className="ri-arrow-left-line"></i>
                                Kirish sahifasiga qaytish
                            </Link>
                        </div>
                    </form>
                </Card>

                {/* Help Section */}
                <Card className="mt-6">
                    <div className="text-center">
                        <h3 className="text-white font-medium mb-3 text-sm md:text-base">Yordam Kerakmi?</h3>
                        <div className="space-y-2 text-white/70 text-xs md:text-sm">
                            <p>• Email kelmasa, spam papkasini tekshiring</p>
                            <p>• Havola 24 soat davomida amal qiladi</p>
                            <p>• Muammo bo'lsa, qo'llab-quvvatlash xizmatiga murojaat qiling</p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
