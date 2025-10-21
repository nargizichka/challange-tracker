import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/base/Card.jsx';
import Button from '../../components/base/Button.jsx';
import {
    getTodayTrack,
    toggleTaskById,
    endDay,
    checkChallengeCompletion
} from './requests.js';

export default function DailyTracker() {
    const navigate = useNavigate();
    const [challenges, setChallenges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState('success');
    const [selectedPenalty, setSelectedPenalty] = useState('');
    const [customSuccessMessage, setCustomSuccessMessage] = useState('');
    const [processingTask, setProcessingTask] = useState(null);
    const [notification, setNotification] = useState(null);
    const [isLastDay, setIsLastDay] = useState(false);

    useEffect(() => {
        loadTodayTrack();
    }, []);

    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => {
                setNotification(null);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [notification]);

    const loadTodayTrack = async () => {
        try {
            setLoading(true);
            const tracks = await getTodayTrack();
            setChallenges(tracks);

            // Check if it's the last day
            checkIfLastDay(tracks);

            setError(null);
        } catch (err) {
            setError('Failed to load today\'s tracks');
            console.error('Error loading tracks:', err);
        } finally {
            setLoading(false);
        }
    };

    // New function: check if it's the last day
    const checkIfLastDay = (tracks) => {
        // If any challenge is on the last day
        const lastDayChallenge = tracks.find(challenge =>
            challenge.isLastDay === true ||
            challenge.currentDay === challenge.totalDays
        );

        setIsLastDay(!!lastDayChallenge);

        // For debug
        if (lastDayChallenge) {
            console.log('Last day detected:', lastDayChallenge);
        }
    };

    const handleToggleTask = async (taskId) => {
        if (processingTask === taskId) return;

        try {
            setProcessingTask(taskId);
            setNotification(null);

            const result = await toggleTaskById(taskId);

            setChallenges(prev => prev.map(challenge =>
                challenge.challengeId === result.challengeId ? result : challenge
            ));

            // Re-check last day after task toggle
            checkIfLastDay(challenges.map(challenge =>
                challenge.challengeId === result.challengeId ? result : challenge
            ));

        } catch (err) {
            console.error('Error toggling task:', err);
            let errorMessage = 'Failed to update task';

            if (err.response && err.response.data) {
                const errorData = err.response.data;
                errorMessage = errorData.message || errorMessage;

                if (errorData.statusCode === 403) {
                    setNotification({
                        type: 'error',
                        message: errorMessage,
                        title: 'Action Not Allowed'
                    });
                    return;
                }
            }
            setError(errorMessage);
        } finally {
            setProcessingTask(null);
        }
    };

    const handleEndDay = async () => {
        try {
            // If it's the last day, end day directly without showing modal
            if (isLastDay) {
                await confirmEndDay();
                return;
            }

            // For normal day, show modal
            const allCompleted = challenges.every(challenge =>
                challenge.tasks.every(task => task.completed)
            );

            if (allCompleted) {
                setModalType('success');
            } else {
                setModalType('penalty');
            }
            setShowModal(true);
        } catch (err) {
            console.error('Error checking completion:', err);
            setError('Failed to check day completion');
        }
    };

    const confirmEndDay = async () => {
        try {
            const data = {};
            if (modalType === 'penalty' && selectedPenalty) {
                data.penalty = selectedPenalty;
            }
            if (modalType === 'success' && customSuccessMessage) {
                data.successMessage = customSuccessMessage;
            }

            const results = await endDay(data);

            // If it's the last day, navigate to complete page
            if (isLastDay) {
                // Get challenge ID (even if multiple challenges, take the first completed one)
                const completedChallenge = results.find(result =>
                    result.isCompleted === true || result.dayCompleted === true
                );

                if (completedChallenge) {
                    // Navigate to complete page after 1.5 seconds (for animation)
                    setTimeout(() => {
                        navigate(`/complete?challengeId=${completedChallenge.challengeId}`);
                    }, 1500);

                    // Show loading state
                    setNotification({
                        type: 'success',
                        message: 'Challenge completed! Redirecting to completion page...',
                        title: 'Congratulations! 🎉'
                    });

                    return; // Early return, don't call setChallenges
                }
            }

            // For normal day, update challenges
            setChallenges(prev => prev.map(challenge => {
                const updatedChallenge = results.find(result => result.challengeId === challenge.challengeId);
                return updatedChallenge || challenge;
            }));

            setShowModal(false);
            setSelectedPenalty('');
            setCustomSuccessMessage('');

            // Success notification
            setNotification({
                type: 'success',
                message: 'Day completed successfully!',
                title: 'Great job! ✅'
            });

        } catch (err) {
            console.error('Error ending day:', err);
            setError('Failed to end day');
        }
    };

    const successQuotes = [
        "Excellence is not a skill, it's an attitude. Well done!",
        "You are becoming the person you were meant to be.",
        "Consistency is the mother of mastery. Keep going!",
        "Today you chose discipline over comfort. That's growth."
    ];

    const penalties = [
        "50 push-ups before bed",
        "No entertainment for 2 hours",
        "Write 'I will be more disciplined' 20 times",
        "Cold shower tomorrow morning",
        "Donate $10 to charity"
    ];

    const todayDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Calculate overall progress
    const totalCompletedTasks = challenges.reduce((sum, challenge) =>
        sum + challenge.completedTasks, 0
    );
    const totalTasks = challenges.reduce((sum, challenge) =>
        sum + challenge.totalTasks, 0
    );
    const overallProgress = totalTasks > 0 ? Math.round((totalCompletedTasks / totalTasks) * 100) : 0;

    // Notification component
    const Notification = () => {
        if (!notification) return null;

        return (
            <div className="fixed top-4 right-4 left-4 sm:left-auto z-50 max-w-sm mx-auto">
                <Card className={`border-l-4 ${
                    notification.type === 'error'
                        ? 'border-red-500 bg-red-500/10'
                        : notification.type === 'success'
                            ? 'border-emerald-500 bg-emerald-500/10'
                            : 'border-cyan-500 bg-cyan-500/10'
                }`}>
                    <div className="flex items-start gap-3">
                        <div className={`flex-shrink-0 mt-0.5 ${
                            notification.type === 'error'
                                ? 'text-red-400'
                                : notification.type === 'success'
                                    ? 'text-emerald-400'
                                    : 'text-cyan-400'
                        }`}>
                            <i className={`ri-${
                                notification.type === 'error'
                                    ? 'error-warning-fill'
                                    : notification.type === 'success'
                                        ? 'checkbox-circle-fill'
                                        : 'information-fill'
                            } text-lg`}></i>
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className={`font-semibold ${
                                notification.type === 'error'
                                    ? 'text-red-300'
                                    : notification.type === 'success'
                                        ? 'text-emerald-300'
                                        : 'text-cyan-300'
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

    if (loading) {
        return (
            <div className="p-4 lg:p-8">
                <div className="max-w-4xl mx-auto">
                    <Card className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
                        <p className="text-white/70">Loading today's challenges...</p>
                    </Card>
                </div>
            </div>
        );
    }

    if (error && !notification) {
        return (
            <div className="p-4 lg:p-8">
                <div className="max-w-4xl mx-auto">
                    <Card className="text-center py-12 border-red-500/30">
                        <i className="ri-error-warning-line text-red-400 text-4xl mb-4"></i>
                        <p className="text-white/70 mb-4">{error}</p>
                        <Button variant="primary" onClick={loadTodayTrack}>
                            Try Again
                        </Button>
                    </Card>
                </div>
            </div>
        );
    }

    if (challenges.length === 0) {
        return (
            <div className="p-4 lg:p-8">
                <div className="max-w-4xl mx-auto">
                    <Card className="text-center py-12">
                        <i className="ri-inbox-line text-white/40 text-4xl mb-4"></i>
                        <h3 className="text-white text-lg mb-2">No Active Challenges</h3>
                        <p className="text-white/60 mb-4">You don't have any active challenges for today.</p>
                        <Button variant="primary">
                            Start a Challenge
                        </Button>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 lg:p-8">
            <div className="max-w-4xl mx-auto">
                {/* Notification */}
                <Notification />

                {/* Header */}
                <div className="text-center mb-6 lg:mb-8">
                    <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">Daily Tracker</h1>
                    <p className="text-white/70 text-sm lg:text-base">{todayDate}</p>
                    <p className="text-cyan-400 font-medium mt-2 text-sm lg:text-base">
                        {challenges.length} Active Challenge{challenges.length > 1 ? 's' : ''}
                    </p>

                    {/* Last Day Banner */}
                    {isLastDay && (
                        <div className="mt-4 p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl">
                            <div className="flex items-center justify-center gap-2 text-purple-300">
                                <i className="ri-trophy-fill text-lg"></i>
                                <span className="font-bold">FINAL DAY! Complete all tasks to finish your challenge!</span>
                                <i className="ri-trophy-fill text-lg"></i>
                            </div>
                        </div>
                    )}
                </div>

                {/* Overall Progress Overview */}
                <Card className="mb-6 lg:mb-8" glow>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
                        <h2 className="text-lg lg:text-xl font-semibold text-white">Today's Progress</h2>
                        <div className="text-center sm:text-right">
                            <div className="text-xl lg:text-2xl font-bold text-cyan-400">
                                {totalCompletedTasks}/{totalTasks}
                            </div>
                            <div className="text-white/60 text-sm">Tasks Completed</div>
                        </div>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-3 lg:h-4 overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-700 ease-out rounded-full"
                            style={{ width: `${overallProgress}%` }}
                        />
                    </div>
                    <div className="text-center mt-2">
                        <span className="text-white/80 text-sm">{overallProgress}% Complete</span>
                    </div>
                </Card>

                {/* Challenges List */}
                <div className="space-y-6 lg:space-y-8 mb-6 lg:mb-8">
                    {challenges.map((challenge) => (
                        <Card key={challenge.challengeId} className="border-cyan-500/20">
                            {/* Challenge Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 lg:mb-6 gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>
                                    <h2 className="text-lg lg:text-xl font-semibold text-white">
                                        {challenge.challengeName}
                                    </h2>
                                </div>
                                <div className="flex items-center gap-4 text-sm">
                                    <div className="text-center">
                                        <div className="text-cyan-400 font-bold">{challenge.completedTasks}/{challenge.totalTasks}</div>
                                        <div className="text-white/60 text-xs">Tasks</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-emerald-400 font-bold">{challenge.progress}%</div>
                                        <div className="text-white/60 text-xs">Progress</div>
                                    </div>
                                </div>
                            </div>

                            {/* Challenge Progress Bar */}
                            <div className="w-full bg-white/10 rounded-full h-2 mb-4 lg:mb-6 overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-700 ease-out rounded-full"
                                    style={{ width: `${challenge.progress}%` }}
                                />
                            </div>

                            {/* Tasks List for this Challenge */}
                            <div className="space-y-3 lg:space-y-4">
                                {challenge.tasks.map((task, taskIndex) => {
                                    // Get task ID (if no _id, use task content as ID)
                                    const taskId = task._id || task.task;

                                    return (
                                        <div key={taskId} className="group">
                                            <div
                                                className={`flex items-center gap-3 lg:gap-4 p-3 lg:p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                                                    task.completed
                                                        ? 'bg-emerald-500/10 border-emerald-500/30 hover:bg-emerald-500/20'
                                                        : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                                                } ${
                                                    processingTask === taskId ? 'opacity-50 cursor-not-allowed' : ''
                                                }`}
                                                onClick={() => !processingTask && handleToggleTask(taskId)}
                                            >
                                                {/* Checkbox with loading state */}
                                                <div className={`w-5 h-5 lg:w-6 lg:h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                                                    task.completed
                                                        ? 'bg-emerald-500 border-emerald-500 scale-110'
                                                        : 'border-white/30 group-hover:border-cyan-400 group-hover:scale-105'
                                                } ${processingTask === taskId ? 'animate-pulse' : ''}`}>
                                                    {processingTask === taskId ? (
                                                        <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                                                    ) : task.completed ? (
                                                        <i className="ri-check-line text-white text-sm"></i>
                                                    ) : null}
                                                </div>

                                                <div className="flex-1 min-w-0">
                                                    <div className={`font-medium transition-all duration-300 text-sm lg:text-base ${
                                                        task.completed ? 'text-white/60 line-through' : 'text-white'
                                                    }`}>
                                                        {task.task}
                                                    </div>
                                                    <div className="text-xs lg:text-sm text-white/50 mt-1">
                                                        {task.motivation}
                                                    </div>
                                                </div>

                                                {task.completed && !processingTask && (
                                                    <div className="flex items-center gap-1 flex-shrink-0">
                                                        <i className="ri-star-fill text-yellow-400"></i>
                                                        <span className="text-emerald-400 text-xs lg:text-sm font-medium hidden sm:inline">Done!</span>
                                                    </div>
                                                )}

                                                {processingTask === taskId && (
                                                    <div className="flex items-center gap-1 flex-shrink-0">
                                                        <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Challenge Status */}
                            {challenge.dayCompleted && (
                                <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                                    <div className="flex items-center gap-2 text-emerald-400">
                                        <i className="ri-checkbox-circle-fill"></i>
                                        <span className="font-medium">Day Completed</span>
                                    </div>
                                    {challenge.successMessage && (
                                        <p className="text-emerald-300 text-sm mt-1">{challenge.successMessage}</p>
                                    )}
                                </div>
                            )}

                            {challenge.penalty && (
                                <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl">
                                    <div className="flex items-center gap-2 text-red-400">
                                        <i className="ri-error-warning-fill"></i>
                                        <span className="font-medium">Penalty Applied</span>
                                    </div>
                                    <p className="text-red-300 text-sm mt-1">{challenge.penalty}</p>
                                </div>
                            )}
                        </Card>
                    ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="secondary" onClick={loadTodayTrack} className="w-full sm:w-auto whitespace-nowrap">
                        <i className="ri-refresh-line"></i>
                        Refresh
                    </Button>
                    <Button
                        variant={isLastDay ? "success" : "primary"}
                        onClick={handleEndDay}
                        className="w-full sm:w-auto whitespace-nowrap"
                    >
                        <i className={isLastDay ? "ri-trophy-line" : "ri-flag-line"}></i>
                        {isLastDay ? 'Finish Challenge' : 'End Day'}
                    </Button>
                </div>

                {/* Success/Penalty Modal */}
                {showModal && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <Card className={`max-w-md w-full text-center ${modalType === 'success' ? 'border-emerald-500/30' : 'border-red-500/30'}`}>
                            {modalType === 'success' ? (
                                <>
                                    <div className="text-4xl lg:text-6xl mb-4">🎉</div>
                                    <h3 className="text-xl lg:text-2xl font-bold text-emerald-400 mb-4">Excellent Work!</h3>
                                    <p className="text-white/80 mb-4 italic text-sm lg:text-base">
                                        {successQuotes[Math.floor(Math.random() * successQuotes.length)]}
                                    </p>

                                    <div className="mb-4">
                                        <label className="block text-white/70 text-sm text-left mb-2">
                                            Custom Success Message (Optional):
                                        </label>
                                        <input
                                            type="text"
                                            value={customSuccessMessage}
                                            onChange={(e) => setCustomSuccessMessage(e.target.value)}
                                            placeholder="Add a personal success note..."
                                            className="w-full p-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm"
                                        />
                                    </div>

                                    <div className="flex items-center justify-center gap-2 mb-6">
                                        <i className="ri-fire-line text-orange-500 text-lg lg:text-xl"></i>
                                        <span className="text-white font-bold text-sm lg:text-base">Streak continues!</span>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="text-4xl lg:text-6xl mb-4">⚡</div>
                                    <h3 className="text-xl lg:text-2xl font-bold text-red-400 mb-4">Penalty Time</h3>
                                    <p className="text-white/80 mb-4 text-sm lg:text-base">
                                        You didn't complete all tasks today. Time for your penalty:
                                    </p>

                                    <div className="mb-4">
                                        <select
                                            value={selectedPenalty}
                                            onChange={(e) => setSelectedPenalty(e.target.value)}
                                            className="w-full p-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm"
                                        >
                                            <option value="">Select a penalty...</option>
                                            {penalties.map((penalty, index) => (
                                                <option key={index} value={penalty}>
                                                    {penalty}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <p className="text-white/60 text-xs lg:text-sm mb-6">
                                        Remember: Discipline is the bridge between goals and accomplishment.
                                    </p>
                                </>
                            )}

                            <div className="flex gap-3">
                                <Button
                                    variant="secondary"
                                    onClick={() => setShowModal(false)}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant={modalType === 'success' ? 'success' : 'danger'}
                                    onClick={confirmEndDay}
                                    className="flex-1"
                                >
                                    {modalType === 'success' ? 'Continue Tomorrow' : 'Accept Penalty'}
                                </Button>
                            </div>
                        </Card>
                    </div>
                )}
            </div>
        </div>
    );
}