import { useState, useEffect } from 'react';
import Card from '../../components/base/Card.jsx';
import Button from '../../components/base/Button.jsx';
import ProgressBar from '../../components/base/ProgressBar.jsx';
import { getDashboardData, startDay, toggleTaskById } from './requests.js';

export default function Dashboard() {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [processingTask, setProcessingTask] = useState(null);
    const [startingDay, setStartingDay] = useState(false);
    const [notification, setNotification] = useState(null);

    useEffect(() => {
        loadDashboardData();
    }, []);

    // Remove notification after time
    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => {
                setNotification(null);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [notification]);

    const loadDashboardData = async () => {
        try {
            setLoading(true);
            const data = await getDashboardData();
            setDashboardData(data);
            setError(null);
        } catch (err) {
            console.error('Error loading dashboard data:', err);
            setError('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    const handleStartDay = async () => {
        try {
            setStartingDay(true);
            await startDay();
            await loadDashboardData(); // Reload fresh data
        } catch (err) {
            console.error('Error starting day:', err);
            setError('Failed to start day');
        } finally {
            setStartingDay(false);
        }
    };

    const handleToggleTask = async (taskId) => {
        if (processingTask === taskId) return;

        try {
            setProcessingTask(taskId);
            setNotification(null); // Clear previous notifications

            await toggleTaskById(taskId);
            await loadDashboardData(); // Reload updated data

        } catch (err) {
            console.error('Error toggling task:', err);

            // If 403 Forbidden, show notification only
            if (err.message.includes('Cannot modify tasks for a completed day') ||
                err.message.includes('403') ||
                err.message.includes('Forbidden')) {

                setNotification({
                    type: 'error',
                    message: err.message || 'Cannot modify tasks for a completed day',
                    title: 'Action Not Allowed'
                });
                return; // Early return, page doesn't go into error state
            }

            // For other errors
            setError('Failed to update task');
        } finally {
            setProcessingTask(null);
        }
    };

    // Notification component
    const Notification = () => {
        if (!notification) return null;

        return (
            <div className="fixed top-4 right-4 left-4 sm:left-auto z-50 max-w-sm mx-auto">
                <Card className={`border-l-4 ${
                    notification.type === 'error'
                        ? 'border-red-500 bg-red-500/10'
                        : 'border-cyan-500 bg-cyan-500/10'
                }`}>
                    <div className="flex items-start gap-3">
                        <div className={`flex-shrink-0 mt-0.5 ${
                            notification.type === 'error' ? 'text-red-400' : 'text-cyan-400'
                        }`}>
                            <i className={`ri-${
                                notification.type === 'error' ? 'error-warning-fill' : 'information-fill'
                            } text-lg`}></i>
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className={`font-semibold ${
                                notification.type === 'error' ? 'text-red-300' : 'text-cyan-300'
                            }`}>
                                {notification.title}
                            </h4>
                            <p className="text-white/80 text-sm mt-1">
                                {notification.message}
                            </p>
                        </div>
                        <button
                            onClick={() => setNotification(null)}
                            className="flex-shrink-0 text-white/50 hover:text-white/80 transition-colors"
                        >
                            <i className="ri-close-line text-lg"></i>
                        </button>
                    </div>
                </Card>
            </div>
        );
    };

    const motivationalQuotes = [
        "Discipline is the bridge between goals and accomplishment.",
        "Success is the sum of small efforts repeated day in and day out.",
        "The pain of discipline weighs ounces, but the pain of regret weighs tons.",
        "Champions don't become champions in the ring. They become champions in their training."
    ];

    const todaysQuote = dashboardData?.todaysQuote || motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

    if (loading) {
        return (
            <div className="p-4 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    <Card className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
                        <p className="text-white/70">Loading your dashboard...</p>
                    </Card>
                </div>
            </div>
        );
    }

    if (error && !notification) {
        return (
            <div className="p-4 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    <Card className="text-center py-12 border-red-500/30">
                        <i className="ri-error-warning-line text-red-400 text-4xl mb-4"></i>
                        <p className="text-white/70 mb-4">{error}</p>
                        <button
                            onClick={loadDashboardData}
                            className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2 rounded-lg transition-colors"
                        >
                            Try Again
                        </button>
                    </Card>
                </div>
            </div>
        );
    }

    if (!dashboardData?.hasActiveChallenge) {
        return (
            <div className="p-4 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    {/* Welcome Section */}
                    <div className="text-center mb-8 lg:mb-12">
                        <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">
                            Welcome to <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Discipline</span>
                        </h1>
                        <p className="text-white/70 text-base lg:text-lg">Ready to start your journey to mastery?</p>
                    </div>

                    {/* No Active Challenge Card */}
                    <Card className="text-center py-12 max-w-2xl mx-auto">
                        <i className="ri-inbox-line text-white/40 text-4xl mb-4"></i>
                        <h3 className="text-white text-lg mb-2">No Active Challenges</h3>
                        <p className="text-white/60 mb-6">You don't have any active challenges. Start a new challenge to begin your journey.</p>
                        <Button variant="primary">
                            <i className="ri-add-line"></i>
                            Start New Challenge
                        </Button>
                    </Card>

                    {/* Quote of the Day */}
                    <Card className="max-w-2xl mx-auto mt-6">
                        <div className="text-center">
                            <i className="ri-lightbulb-line text-yellow-400 text-2xl lg:text-3xl mb-4"></i>
                            <h3 className="text-base lg:text-lg font-semibold text-white mb-4">Quote of the Day</h3>
                            <p className="text-white/80 italic leading-relaxed text-sm lg:text-base">{todaysQuote}</p>
                        </div>
                    </Card>
                </div>
            </div>
        );
    }

    const { currentChallenge, todaysTasks, stats } = dashboardData;

    return (
        <div className="p-4 lg:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Notification */}
                <Notification />

                {/* Welcome Section */}
                <div className="text-center mb-8 lg:mb-12">
                    <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">
                        Welcome to <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Discipline</span>
                    </h1>
                    <p className="text-white/70 text-base lg:text-lg">One more day closer to mastery</p>
                </div>

                {/* Main Dashboard Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-6 lg:mb-8">
                    {/* Current Challenge Card */}
                    <Card className="lg:col-span-2" glow>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                            <div>
                                <h2 className="text-xl lg:text-2xl font-bold text-white mb-2">{currentChallenge.name}</h2>
                                <p className="text-white/60 text-sm lg:text-base">Day {currentChallenge.day} of {currentChallenge.totalDays}</p>
                            </div>
                            <div className="text-center sm:text-right">
                                <div className="text-2xl lg:text-3xl font-bold text-cyan-400">{currentChallenge.day}</div>
                                <div className="text-white/60 text-xs lg:text-sm">Days completed</div>
                            </div>
                        </div>

                        <ProgressBar progress={currentChallenge.progress} className="mb-6" />

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className="text-center">
                                    <div className="text-xl lg:text-2xl font-bold text-emerald-400">{currentChallenge.completedToday}</div>
                                    <div className="text-white/60 text-xs">Completed</div>
                                </div>
                                <div className="text-white/40">/</div>
                                <div className="text-center">
                                    <div className="text-xl lg:text-2xl font-bold text-white">{currentChallenge.tasksToday}</div>
                                    <div className="text-white/60 text-xs">Total tasks</div>
                                </div>
                            </div>
                            <Button
                                variant="primary"
                                className="w-full sm:w-auto whitespace-nowrap"
                                onClick={handleStartDay}
                                disabled={currentChallenge.todayTrackExists || startingDay}
                            >
                                {startingDay ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                        Starting...
                                    </>
                                ) : (
                                    <>
                                        <i className="ri-play-circle-line"></i>
                                        {currentChallenge.todayTrackExists ? 'Day Started' : 'Start Day'}
                                    </>
                                )}
                            </Button>
                        </div>
                    </Card>

                    {/* Quote of the Day */}
                    <Card>
                        <div className="text-center">
                            <i className="ri-lightbulb-line text-yellow-400 text-2xl lg:text-3xl mb-4"></i>
                            <h3 className="text-base lg:text-lg font-semibold text-white mb-4">Quote of the Day</h3>
                            <p className="text-white/80 italic leading-relaxed text-sm lg:text-base">{todaysQuote}</p>
                        </div>
                    </Card>
                </div>

                {/* Today's Tasks Preview */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                    <Card>
                        <h3 className="text-lg lg:text-xl font-semibold text-white mb-4 lg:mb-6 flex items-center gap-2">
                            <i className="ri-task-line text-cyan-400"></i>
                            Today's Tasks
                        </h3>
                        <div className="space-y-3">
                            {todaysTasks.length === 0 ? (
                                <div className="text-center py-8">
                                    <i className="ri-inbox-line text-white/40 text-2xl mb-2"></i>
                                    <p className="text-white/60">No tasks for today</p>
                                    <p className="text-white/40 text-sm mt-1">Start your day to see tasks</p>
                                </div>
                            ) : (
                                todaysTasks.map((task) => (
                                    <div
                                        key={task.id}
                                        className={`flex items-center gap-3 p-3 rounded-lg transition-colors cursor-pointer ${
                                            task.completed
                                                ? 'bg-emerald-500/10 border border-emerald-500/20'
                                                : 'bg-white/5 hover:bg-white/10 border border-transparent'
                                        } ${processingTask === task.id ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        onClick={() => !processingTask && handleToggleTask(task.id)}
                                    >
                                        <div className={`w-4 h-4 lg:w-5 lg:h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                                            task.completed
                                                ? 'bg-emerald-500 border-emerald-500'
                                                : 'border-white/30 hover:border-white/50'
                                        } ${processingTask === task.id ? 'animate-pulse' : ''}`}>
                                            {processingTask === task.id ? (
                                                <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                                            ) : task.completed ? (
                                                <i className="ri-check-line text-white text-xs"></i>
                                            ) : null}
                                        </div>
                                        <span className={`flex-1 text-sm lg:text-base ${task.completed ? 'text-white/60 line-through' : 'text-white'}`}>
                                            {task.task}
                                        </span>
                                        {task.completed && !processingTask && (
                                            <i className="ri-star-fill text-yellow-400 flex-shrink-0"></i>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                        <Button variant="secondary" className="w-full mt-6 whitespace-nowrap">
                            <i className="ri-arrow-right-line"></i>
                            View All Tasks
                        </Button>
                    </Card>

                    {/* Quick Stats */}
                    <Card>
                        <h3 className="text-lg lg:text-xl font-semibold text-white mb-4 lg:mb-6 flex items-center gap-2">
                            <i className="ri-bar-chart-line text-violet-400"></i>
                            Quick Stats
                        </h3>
                        <div className="space-y-4 lg:space-y-6">
                            <div className="flex items-center justify-between">
                                <span className="text-white/70 text-sm lg:text-base">Current Streak</span>
                                <div className="flex items-center gap-2">
                                    <i className="ri-fire-line text-orange-500"></i>
                                    <span className="text-white font-bold text-sm lg:text-base">{stats.currentStreak} days</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-white/70 text-sm lg:text-base">Best Streak</span>
                                <div className="flex items-center gap-2">
                                    <i className="ri-trophy-line text-yellow-400"></i>
                                    <span className="text-white font-bold text-sm lg:text-base">{stats.bestStreak} days</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-white/70 text-sm lg:text-base">Total Challenges</span>
                                <span className="text-white font-bold text-sm lg:text-base">{stats.completedChallenges} completed</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-white/70 text-sm lg:text-base">Success Rate</span>
                                <span className="text-emerald-400 font-bold text-sm lg:text-base">{stats.successRate}%</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}