

export default function Card({ children, className = '', glow = false }) {
    return (
        <div className={`
      bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6
      ${glow ? 'shadow-2xl shadow-cyan-500/10' : 'shadow-xl'}
      hover:bg-white/10 transition-all duration-300
      ${className}
    `}>
            {children}
        </div>
    );
}
