import { useState, useEffect } from 'react';
import Card from '../../components/base/Card.jsx';
import ProgressBar from '../../components/base/ProgressBar.jsx';
import { getProgressOverview } from './requests.js';

export default function Progress() {
    const [progressData, setProgressData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadProgressData();
    }, []);

    const loadProgressData = async () => {
        try {
            setLoading(true);
            console.log('Loading progress data...');
            const data = await getProgressOverview();
            console.log('Progress data loaded successfully:', data);
            setProgressData(data);
            setError(null);
        } catch (err) {
            console.error('Error loading progress data:', err);
            console.error('Error details:', err.message, err.stack);
            setError(err.message || 'Failed to load progress data');

            // Fallback data for development
            if (process.env.NODE_ENV === 'development') {
                console.log('Using fallback data for development');
                setProgressData(getFallbackProgressData());
            }
        } finally {
            setLoading(false);
        }
    };

    // Fallback data function
    const getFallbackProgressData = () => {
        return {
            stats: {
                totalChallenges: 3,
                completedChallenges: 2,
                currentStreak: 12,
                bestStreak: 28,
                totalDays: 89,
                successRate: 87,
                averageTasksPerDay: 4.2
            },
            weeklyData: [
                { day: 'Mon', completed: 4, total: 5, percentage: 80 },
                { day: 'Tue', completed: 5, total: 5, percentage: 100 },
                { day: 'Wed', completed: 3, total: 5, percentage: 60 },
                { day: 'Thu', completed: 5, total: 5, percentage: 100 },
                { day: 'Fri', completed: 4, total: 5, percentage: 80 },
                { day: 'Sat', completed: 5, total: 5, percentage: 100 },
                { day: 'Sun', completed: 2, total: 5, percentage: 40 }
            ],
            monthlyProgress: [
                { month: 'Oct', success: 85 },
                { month: 'Nov', success: 92 },
                { month: 'Dec', success: 78 },
                { month: 'Jan', success: 88 }
            ],
            achievements: [
                { id: 1, name: "First Steps", description: "Complete your first challenge", icon: "ri-footprint-line", earned: true, date: "2023-12-01" },
                { id: 2, name: "Consistency King", description: "7-day streak", icon: "ri-fire-line", earned: true, date: "2023-12-08" },
                { id: 3, name: "Focus Master", description: "Complete Focus Challenge", icon: "ri-focus-3-line", earned: true, date: "2024-01-15" },
                { id: 4, name: "Iron Will", description: "30-day streak", icon: "ri-shield-line", earned: false },
                { id: 5, name: "Discipline Warrior", description: "Complete 5 challenges", icon: "ri-sword-line", earned: false },
                { id: 6, name: "Legendary", description: "100-day streak", icon: "ri-trophy-line", earned: false }
            ],
            challengeHistory: [
                {
                    id: '1',
                    name: '30-Day Fitness Beast',
                    status: 'Completed',
                    statusIcon: 'ri-checkbox-circle-fill',
                    statusColor: 'emerald',
                    progress: 100,
                    startDate: '2023-12-01',
                    endDate: '2023-12-31'
                },
                {
                    id: '2',
                    name: '14-Day Focus Master',
                    status: 'In Progress',
                    statusIcon: 'ri-play-circle-line',
                    statusColor: 'cyan',
                    progress: 57,
                    startDate: '2024-01-15',
                    endDate: '2024-01-29'
                }
            ]
        };
    };

    // Status colors
    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'emerald';
            case 'In Progress': return 'cyan';
            case 'Draft': return 'yellow';
            default: return 'gray';
        }
    };

    // Status icons
    const getStatusIcon = (status) => {
        switch (status) {
            case 'Completed': return 'ri-checkbox-circle-fill';
            case 'In Progress': return 'ri-play-circle-line';
            case 'Draft': return 'ri-draft-line';
            default: return 'ri-question-line';
        }
    };

    // Status text
    const getStatusText = (status) => {
        switch (status) {
            case 'Completed': return 'Completed';
            case 'In Progress': return 'In Progress';
            case 'Draft': return 'Draft';
            default: return 'Not Started';
        }
    };

    if (loading) {
        return (
            <div className="p-4 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    <Card className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
                        <p className="text-white/70">Loading your progress...</p>
                    </Card>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-4 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    <Card className="text-center py-12 border-red-500/30">
                        <i className="ri-error-warning-line text-red-400 text-4xl mb-4"></i>
                        <p className="text-white/70 mb-4">{error}</p>
                        <button
                            onClick={loadProgressData}
                            className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-lg transition-colors"
                        >
                            Try Again
                        </button>
                    </Card>
                </div>
            </div>
        );
    }

    if (!progressData) {
        return (
            <div className="p-4 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    <Card className="text-center py-12">
                        <i className="ri-inbox-line text-white/40 text-4xl mb-4"></i>
                        <h3 className="text-white text-lg mb-2">No Progress Data</h3>
                        <p className="text-white/60 mb-4">Start your first challenge to see your progress here.</p>
                    </Card>
                </div>
            </div>
        );
    }

    const { stats, weeklyData, monthlyProgress, achievements, challengeHistory } = progressData;

    return (
        <div className="p-4 lg:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-6 lg:mb-8">
                    <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">Progress Overview</h1>
                    <p className="text-white/70 text-sm lg:text-base">Track your journey to mastery</p>
                </div>

                {/* Key Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
                    <Card className="text-center">
                        <div className="text-2xl lg:text-3xl font-bold text-cyan-400 mb-2">
                            {stats?.currentStreak || 0}
                        </div>
                        <div className="text-white/70 text-xs lg:text-sm">Current Streak</div>
                        <div className="text-white/50 text-xs mt-1">(80%+ daily)</div>
                        <i className="ri-fire-line text-orange-500 text-lg lg:text-xl mt-2"></i>
                    </Card>
                    <Card className="text-center">
                        <div className="text-2xl lg:text-3xl font-bold text-emerald-400 mb-2">
                            {stats?.successRate || 0}%
                        </div>
                        <div className="text-white/70 text-xs lg:text-sm">Success Rate</div>
                        <div className="text-white/50 text-xs mt-1">(80%+ days)</div>
                        <i className="ri-checkbox-circle-line text-emerald-500 text-lg lg:text-xl mt-2"></i>
                    </Card>
                    <Card className="text-center">
                        <div className="text-2xl lg:text-3xl font-bold text-violet-400 mb-2">
                            {stats?.bestStreak || 0}
                        </div>
                        <div className="text-white/70 text-xs lg:text-sm">Best Streak</div>
                        <div className="text-white/50 text-xs mt-1">All time record</div>
                        <i className="ri-trophy-line text-yellow-500 text-lg lg:text-xl mt-2"></i>
                    </Card>
                    <Card className="text-center">
                        <div className="text-2xl lg:text-3xl font-bold text-yellow-400 mb-2">
                            {stats?.totalDays || 0}
                        </div>
                        <div className="text-white/70 text-xs lg:text-sm">Total Days</div>
                        <div className="text-white/50 text-xs mt-1">Tracked</div>
                        <i className="ri-calendar-line text-violet-500 text-lg lg:text-xl mt-2"></i>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
                    {/* Weekly Performance */}
                    <Card>
                        <h2 className="text-lg lg:text-xl font-semibold text-white mb-4 lg:mb-6 flex items-center gap-2">
                            <i className="ri-bar-chart-line text-cyan-400"></i>
                            This Week's Performance
                        </h2>
                        <div className="space-y-4">
                            {weeklyData && weeklyData.map((day, index) => (
                                <div key={index} className="flex items-center gap-3 lg:gap-4">
                                    <div className="w-10 lg:w-12 text-white/70 text-xs lg:text-sm font-medium">{day.day}</div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-white/60 text-xs">{day.completed}/{day.total} tasks</span>
                                            <span className="text-white text-xs font-bold">{day.percentage}%</span>
                                        </div>
                                        <div className="w-full bg-white/10 rounded-full h-2">
                                            <div
                                                className={`h-full rounded-full transition-all duration-500 ${
                                                    day.percentage === 100 ? 'bg-gradient-to-r from-emerald-500 to-teal-600' :
                                                        day.percentage >= 80 ? 'bg-gradient-to-r from-cyan-500 to-blue-600' :
                                                            day.percentage >= 60 ? 'bg-gradient-to-r from-yellow-500 to-orange-600' :
                                                                'bg-gradient-to-r from-red-500 to-pink-600'
                                                }`}
                                                style={{ width: `${day.percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Monthly Trends */}
                    <Card>
                        <h2 className="text-lg lg:text-xl font-semibold text-white mb-4 lg:mb-6 flex items-center gap-2">
                            <i className="ri-line-chart-line text-violet-400"></i>
                            Monthly Success Rate
                        </h2>
                        <div className="space-y-4 lg:space-y-6">
                            {monthlyProgress && monthlyProgress.map((month, index) => (
                                <div key={index}>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-white/70 font-medium text-sm lg:text-base">{month.month}</span>
                                        <span className="text-white font-bold text-sm lg:text-base">{month.success}%</span>
                                    </div>
                                    <ProgressBar
                                        progress={month.success}
                                        showLabel={false}
                                        color={month.success >= 90 ? 'emerald' : month.success >= 80 ? 'cyan' : 'violet'}
                                    />
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Achievements */}
                <Card className="mb-6 lg:mb-8">
                    <h2 className="text-lg lg:text-xl font-semibold text-white mb-4 lg:mb-6 flex items-center gap-2">
                        <i className="ri-award-line text-yellow-400"></i>
                        Achievements
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {achievements && achievements.map((achievement) => (
                            <div key={achievement.id} className={`p-4 rounded-xl border transition-all duration-300 ${
                                achievement.earned
                                    ? 'bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/30 hover:from-yellow-500/20 hover:to-orange-500/20'
                                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                            }`}>
                                <div className="flex items-center gap-3 mb-2">
                                    <div className={`w-8 h-8 lg:w-10 lg:h-10 rounded-full flex items-center justify-center ${
                                        achievement.earned ? 'bg-yellow-500/20 text-yellow-400' : 'bg-white/10 text-white/40'
                                    }`}>
                                        <i className={`${achievement.icon} text-base lg:text-lg`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className={`font-semibold text-sm lg:text-base ${achievement.earned ? 'text-yellow-400' : 'text-white/60'}`}>
                                            {achievement.name}
                                        </h3>
                                        {achievement.earned && achievement.date && (
                                            <div className="text-white/50 text-xs">Earned: {achievement.date}</div>
                                        )}
                                    </div>
                                    {achievement.earned && (
                                        <i className="ri-checkbox-circle-fill text-emerald-400 text-lg lg:text-xl"></i>
                                    )}
                                </div>
                                <p className={`text-xs lg:text-sm ${achievement.earned ? 'text-white/80' : 'text-white/50'}`}>
                                    {achievement.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Challenge History */}
                <Card>
                    <h2 className="text-lg lg:text-xl font-semibold text-white mb-4 lg:mb-6 flex items-center gap-2">
                        <i className="ri-history-line text-blue-400"></i>
                        Challenge History
                    </h2>
                    <div className="space-y-4">
                        {!challengeHistory || challengeHistory.length === 0 ? (
                            <div className="text-center py-8">
                                <i className="ri-inbox-line text-white/40 text-4xl mb-4"></i>
                                <p className="text-white/60">No challenges found</p>
                            </div>
                        ) : (
                            challengeHistory.map((challenge) => {
                                const statusColor = getStatusColor(challenge.status);
                                const statusIcon = getStatusIcon(challenge.status);
                                const statusText = getStatusText(challenge.status);

                                return (
                                    <div key={challenge.id} className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-xl gap-3 ${
                                        challenge.status === 'Completed' ? 'bg-emerald-500/10 border-emerald-500/30' :
                                            challenge.status === 'In Progress' ? 'bg-cyan-500/10 border-cyan-500/30' :
                                                'bg-white/5 border-white/10'
                                    }`}>
                                        <div className="flex items-center gap-3">
                                            <i className={`${statusIcon} text-${statusColor}-400 text-lg lg:text-xl`}></i>
                                            <div>
                                                <h3 className="text-white font-medium text-sm lg:text-base">{challenge.name}</h3>
                                                {challenge.startDate && (
                                                    <p className="text-white/60 text-xs lg:text-sm">
                                                        {new Date(challenge.startDate).toLocaleDateString()} - {challenge.endDate ? new Date(challenge.endDate).toLocaleDateString() : 'Present'}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-center sm:text-right">
                                            <div className={`text-${statusColor}-400 font-bold text-sm lg:text-base`}>
                                                {challenge.progress}%
                                            </div>
                                            <div className="text-white/60 text-xs">{statusText}</div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}