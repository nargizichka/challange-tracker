
import { useState } from 'react';
import Sidebar from '../../components/feature/Sidebar.jsx';
import TopBar from '../../components/feature/Topbar.jsx';
import Dashboard from '../dashboard/page.jsx';
import DailyTracker from '../tracker/page.jsx';
import Challenges from '../challenges/page.jsx';
import Progress from '../progress/page.jsx';
import Completion from '../completion/page.jsx';

export default function Home() {
    const [currentPage, setCurrentPage] = useState('dashboard');
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    const renderPage = () => {
        switch (currentPage) {
            case 'dashboard':
                return <Dashboard />;
            case 'tracker':
                return <DailyTracker />;
            case 'challenges':
                return <Challenges />;
            case 'progress':
                return <Progress />;
            case 'completion':
                return <Completion />;
            default:
                return <Dashboard />;
        }
    };

    const motivationalQuotes = [
        "Discipline is the bridge between goals and accomplishment.",
        "Success is the sum of small efforts repeated day in and day out.",
        "The pain of discipline weighs ounces, but the pain of regret weighs tons.",
        "Champions don't become champions in the ring. They become champions in their training."
    ];

    const todaysQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />

            <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-16 lg:ml-64'}`}>
                <TopBar streak={12} quote={todaysQuote} />

                <main className="relative">
                    {renderPage()}
                </main>
            </div>
        </div>
    );
}
