
import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Card from '../../../components/base/Card.jsx';
import Button from '../../../components/base/Button.jsx';

export default function Page() {
    const [searchParams] = useSearchParams();
    const [isVerifying, setIsVerifying] = useState(true);
    const [isVerified, setIsVerified] = useState(false);
    const [error, setError] = useState('');
    const [resendLoading, setResendLoading] = useState(false);
    const [resendSuccess, setResendSuccess] = useState(false);

    const email = searchParams.get('email') || 'user@example.com';
    const token = searchParams.get('token');

    const motivationalQuotes = [
        "Har bir yangi boshlanish imkoniyatdir.",
        "Sabr va intizom eng katta kuchdir.",
        "Muvaffaqiyat yo'lida har qadam muhim.",
        "Bugun sizning yangi hayotingiz boshlanadi."
    ];

    const todaysQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

    useEffect(() => {
        // Simulate email verification process
        const verifyEmail = async () => {
            setIsVerifying(true);

            // Simulate API call delay
            setTimeout(() => {
                if (token && token.length > 10) {
                    setIsVerified(true);
                    setError('');
                } else {
                    setError('Noto\'g\'ri yoki muddati o\'tgan tasdiqlash havolasi');
                }
                setIsVerifying(false);
            }, 2000);
        };

        if (token) {
            verifyEmail();
        } else {
            setIsVerifying(false);
        }
    }, [token]);

    const handleResendEmail = async () => {
        setResendLoading(true);
        setResendSuccess(false);

        // Simulate API call
        setTimeout(() => {
            setResendLoading(false);
            setResendSuccess(true);
        }, 1500);
    };

    // Verification in progress
    if (isVerifying) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
                <div className="max-w-md w-full">
                    <Card className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <i className="ri-loader-4-line text-white text-2xl animate-spin"></i>
                        </div>

                        <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">Tasdiqlash...</h1>

                        <p className="text-white/70 mb-6 text-sm md:text-base">
                            Email manzilingiz tasdiqlanmoqda, iltimos kuting...
                        </p>

                        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4">
                            <p className="text-cyan-400 text-sm md:text-base">
                                Bu jarayon bir necha soniya davom etishi mumkin
                            </p>
                        </div>
                    </Card>
                </div>
            </div>
        );
    }

    // Email verified successfully
    if (isVerified) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
                <div className="max-w-md w-full">
                    <Card className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <i className="ri-checkbox-circle-line text-white text-2xl"></i>
                        </div>

                        <h1 className="text-2xl md:text-3xl font-bold text-emerald-400 mb-4">Muvaffaqiyatli!</h1>

                        <p className="text-white/70 mb-6 text-sm md:text-base">
                            <strong className="text-cyan-400">{email}</strong> manzili muvaffaqiyatli tasdiqlandi.
                        </p>

                        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 mb-6">
                            <h3 className="text-emerald-400 font-medium mb-2 text-sm md:text-base">Tabriklaymiz! 🎉</h3>
                            <p className="text-white/70 text-xs md:text-sm">
                                Endi siz Temir Intizom platformasining to'liq imkoniyatlaridan foydalanishingiz mumkin.
                            </p>
                        </div>

                        <div className="space-y-3">
                            <Link to="/login">
                                <Button variant="primary" className="w-full">
                                    <i className="ri-login-box-line"></i>
                                    Tizimga Kirish
                                </Button>
                            </Link>

                            <Link to="/dashboard">
                                <Button variant="secondary" className="w-full">
                                    <i className="ri-dashboard-line"></i>
                                    Bosh Sahifaga O'tish
                                </Button>
                            </Link>
                        </div>
                    </Card>

                    {/* Motivational Quote */}
                    <Card className="mt-6 text-center">
                        <div className="flex items-center justify-center gap-2 mb-3">
                            <i className="ri-star-line text-yellow-400 text-lg"></i>
                            <span className="text-white/80 text-sm md:text-base font-medium">Sizning Uchun</span>
                        </div>
                        <p className="text-white/90 italic text-sm md:text-base">{todaysQuote}</p>
                    </Card>
                </div>
            </div>
        );
    }

    // Email verification failed or no token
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
                    <p className="text-white/60 text-sm md:text-base">Email Tasdiqlash</p>
                </div>

                <Card className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <i className="ri-error-warning-line text-white text-2xl"></i>
                    </div>

                    <h1 className="text-2xl md:text-3xl font-bold text-red-400 mb-4">Tasdiqlash Xatosi</h1>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6">
                            <p className="text-red-300 text-sm md:text-base">{error}</p>
                        </div>
                    )}

                    <p className="text-white/70 mb-6 text-sm md:text-base">
                        Email tasdiqlashda muammo yuz berdi. Iltimos, qayta urinib ko'ring.
                    </p>

                    {resendSuccess && (
                        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 mb-6">
                            <p className="text-emerald-400 text-sm">
                                Yangi tasdiqlash havolasi yuborildi!
                            </p>
                        </div>
                    )}

                    <div className="space-y-3">
                        <Button
                            variant="primary"
                            className="w-full"
                            onClick={handleResendEmail}
                            disabled={resendLoading}
                        >
                            {resendLoading ? (
                                <>
                                    <i className="ri-loader-4-line animate-spin"></i>
                                    Yuborilmoqda...
                                </>
                            ) : (
                                <>
                                    <i className="ri-refresh-line"></i>
                                    Qayta Yuborish
                                </>
                            )}
                        </Button>

                        <Link to="/login">
                            <Button variant="secondary" className="w-full">
                                <i className="ri-arrow-left-line"></i>
                                Kirish Sahifasiga Qaytish
                            </Button>
                        </Link>
                    </div>
                </Card>

                {/* Help Section */}
                <Card className="mt-6">
                    <div className="text-center">
                        <h3 className="text-white font-medium mb-3 text-sm md:text-base">Yordam</h3>
                        <div className="space-y-2 text-white/70 text-xs md:text-sm">
                            <p>• Email qutingizni va spam papkasini tekshiring</p>
                            <p>• Havola muddati 24 soat</p>
                            <p>• Muammo davom etsa, qo'llab-quvvatlash xizmatiga murojaat qiling</p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
2