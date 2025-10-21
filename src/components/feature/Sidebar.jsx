import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react"; // Yangi import

export default function Sidebar({ currentPage, isCollapsed, onToggleCollapse }) {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [userEmail, setUserEmail] = useState("user@example.com"); // Yangi state
    const [userName, setUserName] = useState("User"); // Yangi state

    const menuItems = [
        { id: "dashboard", label: t("Dashboard"), icon: "ri-dashboard-line", path: "/dashboard" },
        { id: "tracker", label: t("Tracker"), icon: "ri-calendar-check-line", path: "/tracker" },
        { id: "challenges", label: t("Challenges"), icon: "ri-trophy-line", path: "/challenges" },
        { id: "progress", label: t("Progress"), icon: "ri-bar-chart-line", path: "/progress" },
        { id: "profile", label: t("Profile"), icon: "ri-user-settings-line", path: "/profile" },
    ];

    // Component yuklanganda user ma'lumotlarini localStorage'dan olish
    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            try {
                const user = JSON.parse(userData);
                setUserEmail(user.email || "user@example.com");
                setUserName(user.fullName || "User");
            } catch (error) {
                console.error('Error parsing user data:', error);
            }
        }
    }, []);

    const handleNavigation = (path) => {
        navigate(path);
    };

    // Yangi logout funksiyasi
    const handleLogout = () => {
        // Barcha token va user ma'lumotlarini tozalash
        localStorage.removeItem('token');
        localStorage.removeItem('access_token'); // access_token ni ham o'chiramiz
        localStorage.removeItem('user');
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');

        // Login sahifasiga yo'naltirish
        navigate('/login');
    };

    // User ismining bosh harfini olish
    const getUserInitial = () => {
        return userName.charAt(0).toUpperCase();
    };

    return (
        <div
            className={`fixed left-0 top-0 h-full bg-slate-900/95 backdrop-blur-sm border-r border-white/10 transition-all duration-300 z-50 flex flex-col
        ${isCollapsed ? "w-16" : "w-64"}`}
        >
            {/* Header */}
            <div className="p-4 lg:p-6 border-b border-white/10 flex items-center justify-between">
                {!isCollapsed && (
                    <div className="flex items-center gap-3 overflow-hidden">
                        <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                            <i className="ri-flashlight-line text-white text-lg"></i>
                        </div>
                        <div>
                            <h1 className="text-white font-bold text-lg">Discipline</h1>
                            <p className="text-white/60 text-xs">Build Better Habits</p>
                        </div>
                    </div>
                )}
                <button
                    onClick={onToggleCollapse}
                    className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                >
                    <i className={`${isCollapsed ? "ri-menu-line" : "ri-close-line"} text-lg`}></i>
                </button>
            </div>

            {/* Navigation - Scrollbar qo'shildi */}
            <nav className="p-4 space-y-2 flex-1 overflow-y-auto"> {/* overflow-y-auto qo'shildi */}
                {/* Custom scrollbar styling */}
                <style jsx>{`
                    nav::-webkit-scrollbar {
                        width: 4px;
                    }
                    nav::-webkit-scrollbar-track {
                        background: rgba(255, 255, 255, 0.05);
                        border-radius: 2px;
                    }
                    nav::-webkit-scrollbar-thumb {
                        background: rgba(255, 255, 255, 0.2);
                        border-radius: 2px;
                    }
                    nav::-webkit-scrollbar-thumb:hover {
                        background: rgba(255, 255, 255, 0.3);
                    }
                `}</style>

                {menuItems.map((item) => {
                    const isActive = currentPage === item.id;

                    return (
                        <button
                            key={item.id}
                            onClick={() => handleNavigation(item.path)}
                            className={`w-full flex items-center justify-center lg:justify-start gap-3 py-3 rounded-xl transition-all duration-200 cursor-pointer
                ${isCollapsed
                                ? "px-0" // kichrayganda icon o'rtada
                                : "px-3"
                            }
                ${
                                isCollapsed
                                    ? isActive
                                        ? "text-cyan-400" // kichrayganda faqat icon rangi
                                        : "text-white/70 hover:text-white"
                                    : isActive
                                        ? "bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-400 border border-cyan-500/30"
                                        : "text-white/70 hover:text-white hover:bg-white/10"
                            }`}
                        >
                            {/* Icon */}
                            <div
                                className={`flex items-center justify-center text-lg flex-shrink-0 w-10 h-10 rounded-lg transition-all duration-200
                  ${
                                    isCollapsed
                                        ? isActive
                                            ? "bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/30"
                                            : "hover:bg-white/10"
                                        : ""
                                }
                `}
                            >
                                <i className={item.icon}></i>
                            </div>

                            {/* Label */}
                            {!isCollapsed && (
                                <span className="font-medium text-sm lg:text-base whitespace-nowrap">{item.label}</span>
                            )}
                        </button>
                    );
                })}
            </nav>

            {/* Bottom Section */}
            {!isCollapsed && (
                <div className="p-4 border-t border-white/10">
                    <div className="bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-xl p-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                                <span className="text-white text-sm font-bold">{getUserInitial()}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-white font-medium text-sm truncate">{userName}</div>
                                <div className="text-white/60 text-xs truncate">{userEmail}</div>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout} // Yangi logout funksiyasi
                            className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors text-sm cursor-pointer whitespace-nowrap"
                        >
                            <i className="ri-logout-box-line"></i>
                            Chiqish
                        </button>
                    </div>
                </div>
            )}

            {/* Agar sidebar kichik bo'lsa, logout button */}
            {isCollapsed && (
                <div className="p-4 border-t border-white/10">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center p-2 text-white/60 hover:text-red-400 hover:bg-red-500/20 rounded-lg transition-colors cursor-pointer"
                        title="Chiqish"
                    >
                        <i className="ri-logout-box-line text-lg"></i>
                    </button>
                </div>
            )}
        </div>
    );
}