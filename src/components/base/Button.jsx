
import { ReactNode } from 'react';

export default function Button({
                                   children,
                                   variant = 'primary',
                                   size = 'md',
                                   onClick,
                                   disabled = false,
                                   className = ''
                               }) {
    const baseClasses = 'whitespace-nowrap cursor-pointer font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm';

    const variants = {
        primary: 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg hover:shadow-cyan-500/25',
        secondary: 'bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/30',
        success: 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-lg hover:shadow-emerald-500/25',
        danger: 'bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-400 hover:to-pink-500 text-white shadow-lg hover:shadow-red-500/25'
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg'
    };

    return (
        <button
            className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}
