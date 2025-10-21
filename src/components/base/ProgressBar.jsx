

export default function ProgressBar({
                                        progress,
                                        className = '',
                                        showLabel = true,
                                        color = 'cyan'
                                    }) {
    const colors = {
        cyan: 'from-cyan-500 to-blue-600',
        emerald: 'from-emerald-500 to-teal-600',
        violet: 'from-violet-500 to-purple-600',
        blue: 'from-blue-500 to-indigo-600'
    };

    return (
        <div className={`w-full ${className}`}>
            <div className="flex justify-between items-center mb-2">
                {showLabel && (
                    <span className="text-sm font-medium text-white/80">Progress</span>
                )}
                {showLabel && (
                    <span className="text-sm font-bold text-white">{Math.round(progress)}%</span>
                )}
            </div>
            <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                <div
                    className={`h-full bg-gradient-to-r ${colors[color]} transition-all duration-700 ease-out rounded-full shadow-lg`}
                    style={{ width: `${Math.min(progress, 100)}%` }}
                />
            </div>
        </div>
    );
}
