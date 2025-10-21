
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
<<<<<<< HEAD
import Sidebar from '../feature/Sidebar.jsx';
import TopBar from '../feature/Topbar.jsx';
=======
import Sidebar from '../feature/Sidebar';
import TopBar from '../feature/Topbar';
>>>>>>> 8d07d5e4a13d6fd28af5cc72d04eae8c9bcfd883


export default function AuthLayout({ children }) {
    const { t } = useTranslation();
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 1024;
            setIsMobile(mobile);
            if (mobile) {
                setSidebarCollapsed(true);
            }
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Mobile Sidebar Icons Strip */}
            {isMobile && (
                <div className="fixed left-0 top-0 w-16 h-full bg-slate-900/95 backdrop-blur-sm border-r border-white/10 z-40 flex flex-col">
                    {/* Burger Menu */}
                    <div className="p-4 border-b border-white/10">
                        <button
                            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                            className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                        >
                            <i className="ri-menu-line text-lg"></i>
                        </button>
                    </div>

                    {/* Quick Icons */}
                    <div className="flex-1 p-2 space-y-2">
                        <button className="w-full h-12 flex items-center justify-center text-white/60 hover:text-cyan-400 hover:bg-white/10 rounded-lg transition-colors cursor-pointer">
                            <i className="ri-dashboard-line text-lg"></i>
                        </button>
                        <button className="w-full h-12 flex items-center justify-center text-white/60 hover:text-cyan-400 hover:bg-white/10 rounded-lg transition-colors cursor-pointer">
                            <i className="ri-calendar-check-line text-lg"></i>
                        </button>
                        <button className="w-full h-12 flex items-center justify-center text-white/60 hover:text-cyan-400 hover:bg-white/10 rounded-lg transition-colors cursor-pointer">
                            <i className="ri-trophy-line text-lg"></i>
                        </button>
                        <button className="w-full h-12 flex items-center justify-center text-white/60 hover:text-cyan-400 hover:bg-white/10 rounded-lg transition-colors cursor-pointer">
                            <i className="ri-bar-chart-line text-lg"></i>
                        </button>
                        <button className="w-full h-12 flex items-center justify-center text-white/60 hover:text-cyan-400 hover:bg-white/10 rounded-lg transition-colors cursor-pointer">
                            <i className="ri-user-settings-line text-lg"></i>
                        </button>
                    </div>
                </div>
            )}

            {/* Main Sidebar */}
            <Sidebar
                currentPage={window.location.pathname.split('/')[1] || 'dashboard'}
                isCollapsed={sidebarCollapsed}
                onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
                isMobile={isMobile}
            />

            {/* Main Content */}
            <div className={`flex flex-col min-h-screen transition-all duration-300 ${
                isMobile ? 'ml-16' : sidebarCollapsed ? 'ml-16' : 'ml-64'
            }`}>
                <TopBar
                    streak={15}
                    quote={t('common.appTagline')}
                />

                <div className="flex-1">
                    {children}
                </div>
            </div>

            {/* Mobile Sidebar Overlay */}
            {isMobile && !sidebarCollapsed && (
                <div
                    className="fixed inset-0 bg-black/50 z-45 lg:hidden"
                    onClick={() => setSidebarCollapsed(true)}
                />
            )}
        </div>
    );
}
