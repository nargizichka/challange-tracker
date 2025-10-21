
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Card from '../../components/base/Card.jsx';
import Button from '../../components/base/Button.jsx';
import Sidebar from '../../components/feature/Sidebar.jsx';
import TopBar from '../../components/feature/Topbar.jsx';

export default function ChallengeDetails() {
    const { t } = useTranslation();
    const { id } = useParams();
    const navigate = useNavigate();
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [challenge, setChallenge] = useState(null);

    // Mock data - bu yerda real ma'lumotlarni olish kerak
    const mockChallenges = [
        {
            id: 1,
            name: "14-Day Focus Master",
            duration: 14,
            status: 'active',
            progress: 57,
            tasks: ["No social media", "Wake up at 6 AM", "Solve ICPC problem", "Read 30 minutes"],
            penalty: "50 push-ups",
            startDate: "2024-01-15",
            endDate: "2024-01-29",
            dailyResults: {
                "Day 1": [true, true, false, true],
                "Day 2": [true, false, true, true],
                "Day 3": [false, true, true, true],
                "Day 4": [true, true, true, false],
                "Day 5": [true, true, false, true],
                "Day 6": [true, false, true, true],
                "Day 7": [true, true, true, true],
                "Day 8": [false, true, true, true],
                "Day 9": [true, true, true, false],
                "Day 10": [true, false, true, true],
                "Day 11": [true, true, false, true],
                "Day 12": [false, true, true, true],
                "Day 13": [true, true, true, true],
                "Day 14": [true, false, true, true]
            }
        },
        {
            id: 2,
            name: "30-Day Fitness Beast",
            duration: 30,
            status: 'completed',
            progress: 100,
            tasks: ["Morning workout", "10k steps", "No junk food", "8 hours sleep"],
            penalty: "Donate $20 to charity",
            startDate: "2023-12-01",
            endDate: "2023-12-31",
            dailyResults: {
                "Day 1": [true, true, true, true],
                "Day 2": [true, true, false, true],
                "Day 3": [true, true, true, true],
                "Day 4": [true, false, true, true],
                "Day 5": [true, true, true, false],
                "Day 6": [false, true, true, true],
                "Day 7": [true, true, true, true],
                "Day 8": [true, true, false, true],
                "Day 9": [true, true, true, true],
                "Day 10": [true, false, true, true]
            }
        }
    ];

    useEffect(() => {
        const foundChallenge = mockChallenges.find(c => c.id === parseInt(id || '0'));
        setChallenge(foundChallenge || null);
    }, [id]);

    if (!challenge) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex">
                <Sidebar
                    isCollapsed={sidebarCollapsed}
                    onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
                />

                <div className="flex-1 flex flex-col min-w-0">
                    <TopBar
                        streak={15}
                        quote="Intizom - maqsad va muvaffaqiyat o'rtasidagi ko'prik."
                    />

                    <div className="flex-1 p-4 lg:p-8 flex items-center justify-center">
                        <Card className="text-center max-w-md w-full">
                            <i className="ri-error-warning-line text-6xl text-red-400 mb-4"></i>
                            <h2 className="text-2xl font-bold text-white mb-4">Challenge topilmadi</h2>
                            <Button variant="primary" onClick={() => navigate('/challenges')} className="whitespace-nowrap">
                                <i className="ri-arrow-left-line"></i>
                                Challengelarga qaytish
                            </Button>
                        </Card>
                    </div>
                </div>
            </div>
        );
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30';
            case 'completed': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30';
            case 'draft': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
            default: return 'text-white/60 bg-white/5 border-white/10';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'active': return 'ri-play-circle-line';
            case 'completed': return 'ri-checkbox-circle-line';
            case 'draft': return 'ri-draft-line';
            default: return 'ri-circle-line';
        }
    };

    const calculateDayStats = () => {
        if (!challenge.dailyResults) return { totalDays: 0, completedDays: 0, successRate: 0 };

        const days = Object.keys(challenge.dailyResults);
        const totalDays = days.length;
        const completedDays = days.filter(day => {
            const dayResults = challenge.dailyResults?.[day];
            return dayResults.every(result => result === true);
        }).length;

        return {
            totalDays,
            completedDays,
            successRate: totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0
        };
    };

    const dayStats = calculateDayStats();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex">
            <Sidebar
                isCollapsed={sidebarCollapsed}
                onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
            />

            <div className="flex-1 flex flex-col min-w-0">
                <TopBar
                    streak={15}
                    quote="Intizom - maqsad va muvaffaqiyat o'rtasidagi ko'prik."
                />

                <div className="flex-1 p-4 lg:p-8 overflow-auto">
                    <div className="max-w-6xl mx-auto">
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 lg:mb-8 gap-4">
                            <div className="flex items-center gap-4">
                                <Button variant="secondary" onClick={() => navigate('/challenges')} className="whitespace-nowrap">
                                    <i className="ri-arrow-left-line"></i>
                                    {t('common.back')}
                                </Button>
                                <div className="min-w-0">
                                    <h1 className="text-2xl lg:text-4xl font-bold text-white mb-2 truncate">{challenge.name}</h1>
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                                        <div className={`px-3 py-1 rounded-full border text-sm font-medium flex items-center gap-2 w-fit ${getStatusColor(challenge.status)}`}>
                                            <i className={getStatusIcon(challenge.status)}></i>
                                            {t(`common.${challenge.status}`)}
                                        </div>
                                        <span className="text-white/70 text-sm">{challenge.duration} {t('common.days')} challenge</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Overview Stats */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
                            <Card className="text-center">
                                <div className="text-2xl lg:text-3xl font-bold text-cyan-400 mb-2">{challenge.progress}%</div>
                                <div className="text-white/60 text-xs lg:text-sm">Umumiy progress</div>
                            </Card>
                            <Card className="text-center">
                                <div className="text-2xl lg:text-3xl font-bold text-emerald-400 mb-2">{dayStats.completedDays}</div>
                                <div className="text-white/60 text-xs lg:text-sm">Muvaffaqiyatli kunlar</div>
                            </Card>
                            <Card className="text-center">
                                <div className="text-2xl lg:text-3xl font-bold text-violet-400 mb-2">{challenge.tasks.length}</div>
                                <div className="text-white/60 text-xs lg:text-sm">Kunlik vazifalar</div>
                            </Card>
                            <Card className="text-center">
                                <div className="text-2xl lg:text-3xl font-bold text-yellow-400 mb-2">{dayStats.successRate}%</div>
                                <div className="text-white/60 text-xs lg:text-sm">Muvaffaqiyat darajasi</div>
                            </Card>
                        </div>

                        {/* Challenge Info */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-6 lg:mb-8">
                            {/* Challenge Details */}
                            <div className="lg:col-span-2">
                                <Card className="mb-6">
                                    <h2 className="text-lg lg:text-xl font-semibold text-white mb-4 flex items-center gap-2">
                                        <i className="ri-information-line text-cyan-400"></i>
                                        Challenge ma'lumotlari
                                    </h2>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-white/70 text-sm">Davomiyligi</label>
                                            <p className="text-white font-medium">{challenge.duration} {t('common.days')}</p>
                                        </div>
                                        {challenge.startDate && (
                                            <div>
                                                <label className="text-white/70 text-sm">Muddat</label>
                                                <p className="text-white font-medium">{challenge.startDate} - {challenge.endDate}</p>
                                            </div>
                                        )}
                                        <div>
                                            <label className="text-white/70 text-sm">Jazo</label>
                                            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 mt-1">
                                                <p className="text-red-300">{challenge.penalty}</p>
                                            </div>
                                        </div>
                                    </div>
                                </Card>

                                {/* Daily Tasks */}
                                <Card>
                                    <h2 className="text-lg lg:text-xl font-semibold text-white mb-4 flex items-center gap-2">
                                        <i className="ri-task-line text-cyan-400"></i>
                                        Kunlik vazifalar
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {challenge.tasks.map((task, index) => (
                                            <div key={index} className="flex items-center gap-3 bg-white/5 rounded-lg p-3">
                                                <i className="ri-checkbox-blank-circle-line text-cyan-400"></i>
                                                <span className="text-white text-sm">{task}</span>
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                            </div>

                            {/* Progress Chart */}
                            <div>
                                <Card>
                                    <h2 className="text-lg lg:text-xl font-semibold text-white mb-4 flex items-center gap-2">
                                        <i className="ri-bar-chart-line text-cyan-400"></i>
                                        Progress
                                    </h2>
                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-white/70 text-sm">Umumiy progress</span>
                                                <span className="text-white font-bold">{challenge.progress}%</span>
                                            </div>
                                            <div className="w-full bg-white/10 rounded-full h-3">
                                                <div
                                                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-500"
                                                    style={{ width: `${challenge.progress}%` }}
                                                />
                                            </div>
                                        </div>

                                        {challenge.dailyResults && (
                                            <div>
                                                <h3 className="text-white/80 font-medium mb-3">Kunlik natijalar</h3>
                                                <div className="grid grid-cols-7 gap-1">
                                                    {Object.entries(challenge.dailyResults).map(([day, results], index) => {
                                                        const daySuccess = results.every(result => result === true);
                                                        const partialSuccess = results.some(result => result === true) && !daySuccess;
                                                        return (
                                                            <div
                                                                key={day}
                                                                className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                                                                    daySuccess
                                                                        ? 'bg-emerald-500 text-white'
                                                                        : partialSuccess
                                                                            ? 'bg-yellow-500 text-white'
                                                                            : 'bg-red-500 text-white'
                                                                }`}
                                                                title={`${day}: ${results.filter(Boolean).length}/${results.length} vazifa`}
                                                            >
                                                                {index + 1}
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                                <div className="flex items-center gap-4 mt-3 text-xs">
                                                    <div className="flex items-center gap-1">
                                                        <div className="w-3 h-3 bg-emerald-500 rounded"></div>
                                                        <span className="text-white/60">To'liq</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                                                        <span className="text-white/60">Qisman</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <div className="w-3 h-3 bg-red-500 rounded"></div>
                                                        <span className="text-white/60">Muvaffaqiyatsiz</span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            </div>
                        </div>

                        {/* Daily Results Table */}
                        {challenge.dailyResults && (
                            <Card>
                                <h2 className="text-lg lg:text-xl font-semibold text-white mb-6 flex items-center gap-2">
                                    <i className="ri-calendar-check-line text-cyan-400"></i>
                                    Batafsil kunlik natijalar
                                </h2>
                                <div className="space-y-4">
                                    {Object.entries(challenge.dailyResults).map(([day, results]) => (
                                        <div key={day} className="bg-white/5 rounded-xl p-4">
                                            <div className="flex items-center justify-between mb-3">
                                                <h4 className="text-white font-medium flex items-center gap-2">
                                                    <i className="ri-calendar-line text-cyan-400"></i>
                                                    {day}
                                                </h4>
                                                <div className="text-sm text-white/60">
                                                    {results.filter(Boolean).length}/{results.length} bajarildi
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                {challenge.tasks.map((task, index) => (
                                                    <div key={index} className="flex items-center gap-3">
                                                        <i className={`${results[index] ? 'ri-checkbox-circle-fill text-emerald-400' : 'ri-close-circle-fill text-red-400'}`}></i>
                                                        <span className={`text-sm ${results[index] ? 'text-white' : 'text-white/60'}`}>
                              {task}
                            </span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="mt-3">
                                                <div className="w-full bg-white/10 rounded-full h-2">
                                                    <div
                                                        className={`h-full rounded-full transition-all duration-300 ${
                                                            results.every(Boolean)
                                                                ? 'bg-gradient-to-r from-emerald-500 to-green-600'
                                                                : results.some(Boolean)
                                                                    ? 'bg-gradient-to-r from-yellow-500 to-orange-600'
                                                                    : 'bg-gradient-to-r from-red-500 to-red-600'
                                                        }`}
                                                        style={{ width: `${(results.filter(Boolean).length / results.length) * 100}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
