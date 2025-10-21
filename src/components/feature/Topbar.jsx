
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function TopBar({ streak, quote }) {
    const { t, i18n } = useTranslation();
    const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

    const languages = [
        { code: 'uz', name: 'O\'zbek', flag: '🇺🇿' },
        { code: 'en', name: 'English', flag: '🇺🇸' },
        { code: 'ru', name: 'Русский', flag: '🇷🇺' }
    ];

    const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

    const changeLanguage = (langCode) => {
        i18n.changeLanguage(langCode);
        setShowLanguageDropdown(false);
    };

    return (
        <div className="bg-slate-800/50 backdrop-blur-sm border-b border-white/10 p-4 lg:p-6 relative z-30">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Left side - Quote */}
                <div className="flex-1 min-w-0">
                    <p className="text-white/80 italic text-sm lg:text-base leading-relaxed truncate">
                        The pain of discipline weighs ounces, but the pain of regret weighs tons
                    </p>
                </div>

                {/* Right side - Streak and Language */}
                <div className="flex items-center gap-4 flex-shrink-0">
                    {/* Streak */}
                    <div className="flex items-center gap-2 bg-orange-500/20 px-3 py-2 rounded-full border border-orange-500/30">
                        <i className="ri-fire-line text-orange-400"></i>
                        <span className="text-white font-bold text-sm">{streak}</span>
                        <span className="text-white/70 text-xs hidden sm:inline">streak</span>
                    </div>

                    {/* Language Selector */}
                    {/*<div className="relative">*/}
                    {/*    <button*/}
                    {/*        onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}*/}
                    {/*        className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-full border border-white/20 transition-colors cursor-pointer"*/}
                    {/*    >*/}
                    {/*        <span className="text-lg">{currentLanguage.flag}</span>*/}
                    {/*        <span className="text-white text-sm font-medium hidden sm:inline">{currentLanguage.name}</span>*/}
                    {/*        <i className={`ri-arrow-down-s-line text-white/70 transition-transform ${showLanguageDropdown ? 'rotate-180' : ''}`}></i>*/}
                    {/*    </button>*/}

                    {/*    /!* Language Dropdown *!/*/}
                    {/*    {showLanguageDropdown && (*/}
                    {/*        <div className="absolute right-0 top-full mt-2 bg-slate-800/95 backdrop-blur-sm border border-white/20 rounded-xl shadow-xl z-[100] min-w-40 overflow-hidden">*/}
                    {/*            {languages.map((language) => (*/}
                    {/*                <button*/}
                    {/*                    key={language.code}*/}
                    {/*                    onClick={() => changeLanguage(language.code)}*/}
                    {/*                    className={`w-full text-left px-4 py-3 hover:bg-white/10 transition-colors flex items-center gap-3 ${*/}
                    {/*                        i18n.language === language.code ? 'bg-cyan-500/20 text-cyan-400' : 'text-white/80'*/}
                    {/*                    }`}*/}
                    {/*                >*/}
                    {/*                    <span className="text-lg">{language.flag}</span>*/}
                    {/*                    <span className="font-medium">{language.name}</span>*/}
                    {/*                    {i18n.language === language.code && (*/}
                    {/*                        <i className="ri-check-line text-cyan-400 ml-auto"></i>*/}
                    {/*                    )}*/}
                    {/*                </button>*/}
                    {/*            ))}*/}
                    {/*        </div>*/}
                    {/*    )}*/}
                    {/*</div>*/}
                </div>
            </div>

            {/* Click outside to close dropdown */}
            {showLanguageDropdown && (
                <div
                    className="fixed inset-0 z-[90]"
                    onClick={() => setShowLanguageDropdown(false)}
                />
            )}
        </div>
    );
}
