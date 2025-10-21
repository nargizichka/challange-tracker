import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/base/Card.jsx';
import Button from '../../components/base/Button.jsx';
import {
    getChallenges,
    createChallengeAPI,
    updateChallengeAPI,
    deleteChallengeAPI,
    startChallengeAPI,
    stopChallengeAPI,
    restartChallengeAPI
} from './requests.js';

export default function Challenges() {
    const navigate = useNavigate();
    const [challenges, setChallenges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [showCreateForm, setShowCreateForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedChallenge, setSelectedChallenge] = useState(null);
    const [newChallenge, setNewChallenge] = useState({
        name: '',
        duration: 14,
        tasks: [''],
        penalty: ''
    });

    // Dropdown state
    const [activeDropdown, setActiveDropdown] = useState(null);
    const dropdownRefs = useRef({});

    // Load challenges
    useEffect(() => {
        loadChallenges();
    }, []);

    // Click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            // Check if click is on a more button or inside any dropdown
            const isMoreButton = event.target.closest('[data-more-button]');
            const isInsideDropdown = Object.values(dropdownRefs.current).some(
                ref => ref && ref.contains && ref.contains(event.target)
            );

            if (!isMoreButton && !isInsideDropdown) {
                setActiveDropdown(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const loadChallenges = async () => {
        try {
            setLoading(true);
            const data = await getChallenges();
            setChallenges(data);
        } catch (err) {
            setError('Challenges could not be loaded');
            console.error('Error loading challenges:', err);
        } finally {
            setLoading(false);
        }
    };

    // More button click handler
    const handleMoreClick = (challengeId, e) => {
        e.stopPropagation();
        e.preventDefault();

        if (activeDropdown === challengeId) {
            setActiveDropdown(null);
        } else {
            setActiveDropdown(challengeId);
        }
    };

    const closeDropdown = () => {
        setActiveDropdown(null);
    };

    // Set ref for dropdown
    const setDropdownRef = (challengeId, el) => {
        if (el) {
            dropdownRefs.current[challengeId] = el;
        }
    };

    const editChallenge = (challenge) => {
        console.log('Editing challenge:', challenge);
        setSelectedChallenge(challenge);
        setNewChallenge({
            name: challenge.name,
            duration: challenge.duration,
            tasks: [...challenge.tasks],
            penalty: challenge.penalty
        });
        setShowEditForm(true);
        closeDropdown();
    };

    const confirmDeleteChallenge = (challenge) => {
        console.log('Deleting challenge:', challenge);
        setSelectedChallenge(challenge);
        setShowDeleteModal(true);
        closeDropdown();
    };

    const deleteConfirmationText = selectedChallenge ?
        `Are you sure you want to delete "${selectedChallenge.name}"? This action cannot be undone.` : '';

    const addTask = () => {
        setNewChallenge({
            ...newChallenge,
            tasks: [...newChallenge.tasks, '']
        });
    };

    const updateTask = (index, value) => {
        const updatedTasks = [...newChallenge.tasks];
        updatedTasks[index] = value;
        setNewChallenge({
            ...newChallenge,
            tasks: updatedTasks
        });
    };

    const removeTask = (index) => {
        setNewChallenge({
            ...newChallenge,
            tasks: newChallenge.tasks.filter((_, i) => i !== index)
        });
    };

    const createChallenge = async () => {
        try {
            const challengeData = {
                name: newChallenge.name,
                duration: newChallenge.duration,
                tasks: newChallenge.tasks.filter(task => task.trim() !== ''),
                penalty: newChallenge.penalty
            };

            await createChallengeAPI(challengeData);
            await loadChallenges();
            setNewChallenge({ name: '', duration: 14, tasks: [''], penalty: '' });
            setShowCreateForm(false);
        } catch (err) {
            console.error('Error creating challenge:', err);
            setError('Failed to create challenge');
        }
    };

    const startChallenge = async (id) => {
        try {
            await startChallengeAPI(id);
            await loadChallenges();
            closeDropdown();
        } catch (err) {
            console.error('Error starting challenge:', err);
            setError('Failed to start challenge');
        }
    };

    const stopChallenge = async (id) => {
        try {
            await stopChallengeAPI(id);
            await loadChallenges();
            closeDropdown();
        } catch (err) {
            console.error('Error stopping challenge:', err);
            setError('Failed to stop challenge');
        }
    };

    const restartChallenge = async (id) => {
        try {
            await restartChallengeAPI(id);
            await loadChallenges();
            closeDropdown();
        } catch (err) {
            console.error('Error restarting challenge:', err);
            setError('Failed to restart challenge');
        }
    };

    const deleteChallenge = async () => {
        if (selectedChallenge) {
            try {
                await deleteChallengeAPI(selectedChallenge._id);
                await loadChallenges();
                setShowDeleteModal(false);
                setSelectedChallenge(null);
            } catch (err) {
                console.error('Error deleting challenge:', err);
                setError('Failed to delete challenge');
            }
        }
    };

    const saveEditChallenge = async () => {
        if (!selectedChallenge) return;

        try {
            const challengeData = {
                name: newChallenge.name,
                duration: newChallenge.duration,
                tasks: newChallenge.tasks.filter(task => task.trim() !== ''),
                penalty: newChallenge.penalty
            };

            await updateChallengeAPI(selectedChallenge._id, challengeData);
            await loadChallenges();
            setShowEditForm(false);
            setSelectedChallenge(null);
            setNewChallenge({ name: '', duration: 14, tasks: [''], penalty: '' });
        } catch (err) {
            console.error('Error updating challenge:', err);
            setError('Failed to update challenge');
        }
    };

    const viewDetails = (id) => {
        navigate(`/challenges/${id}`);
        closeDropdown();
    };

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

    const getStatusText = (status) => {
        switch (status) {
            case 'active': return 'Active';
            case 'completed': return 'Completed';
            case 'draft': return 'Draft';
            default: return 'Inactive';
        }
    };

    const calculateProgress = (challenge) => {
        if (challenge.progress !== undefined) return challenge.progress;

        if (challenge.dailyResults && Object.keys(challenge.dailyResults).length > 0) {
            const totalDays = challenge.duration;
            const completedDays = Object.keys(challenge.dailyResults).length;
            return Math.round((completedDays / totalDays) * 100);
        }

        return 0;
    };

    if (loading) {
        return (
            <div className="p-8 flex justify-center items-center min-h-64">
                <div className="text-white text-lg">Loading challenges...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-8 flex justify-center items-center min-h-64">
                <div className="text-red-400 text-lg">{error}</div>
            </div>
        );
    }

    return (
        <div className="p-4 lg:p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 lg:mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">Challenges</h1>
                        <p className="text-white/70 text-sm lg:text-base">Create and manage your discipline challenges</p>
                    </div>
                    <Button variant="primary" onClick={() => setShowCreateForm(true)} className="w-full lg:w-auto whitespace-nowrap">
                        <i className="ri-add-line"></i>
                        Create Challenge
                    </Button>
                </div>

                {/* Challenges Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
                    {challenges.map((challenge) => (
                        <Card key={challenge._id} className="hover:scale-105 transition-transform duration-300 relative">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-base lg:text-lg font-semibold text-white truncate pr-2">{challenge.name}</h3>
                                <div className={`px-2 py-1 rounded-full border text-xs font-medium flex items-center gap-1 flex-shrink-0 ${getStatusColor(challenge.status)}`}>
                                    <i className={getStatusIcon(challenge.status)}></i>
                                    <span className="hidden sm:inline">{getStatusText(challenge.status)}</span>
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-white/70 text-sm">Progress</span>
                                    <span className="text-white font-bold text-sm lg:text-base">{calculateProgress(challenge)}%</span>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-2">
                                    <div
                                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-500"
                                        style={{ width: `${calculateProgress(challenge)}%` }}
                                    />
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <i className="ri-calendar-line text-cyan-400"></i>
                                    <span className="text-white/70 text-sm">{challenge.duration} days</span>
                                </div>
                                {challenge.startDate && (
                                    <div className="text-white/60 text-xs">
                                        {new Date(challenge.startDate).toLocaleDateString()} - {new Date(challenge.endDate).toLocaleDateString()}
                                    </div>
                                )}
                            </div>

                            <div className="mb-4">
                                <h4 className="text-white/80 text-sm font-medium mb-2">Tasks ({challenge.tasks.length})</h4>
                                <div className="space-y-1">
                                    {challenge.tasks.slice(0, 2).map((task, index) => (
                                        <div key={index} className="text-white/60 text-xs flex items-center gap-2">
                                            <i className="ri-checkbox-blank-circle-line text-cyan-400 flex-shrink-0"></i>
                                            <span className="truncate">{task}</span>
                                        </div>
                                    ))}
                                    {challenge.tasks.length > 2 && (
                                        <div className="text-white/40 text-xs">+{challenge.tasks.length - 2} more...</div>
                                    )}
                                </div>
                            </div>

                            <div className="mb-6">
                                <div className="flex items-center gap-2 mb-1">
                                    <i className="ri-alert-line text-red-400"></i>
                                    <span className="text-white/70 text-sm">Penalty</span>
                                </div>
                                <p className="text-red-300 text-xs truncate">{challenge.penalty}</p>
                            </div>

                            <div className="flex gap-2">
                                {challenge.status === 'active' && (
                                    <Button variant="danger" size="sm" className="flex-1 text-xs lg:text-sm whitespace-nowrap" onClick={() => stopChallenge(challenge._id)}>
                                        <i className="ri-stop-line"></i>
                                        <span className="hidden sm:inline">Stop</span>
                                    </Button>
                                )}
                                {challenge.status === 'draft' && (
                                    <Button variant="success" size="sm" className="flex-1 text-xs lg:text-sm whitespace-nowrap" onClick={() => startChallenge(challenge._id)}>
                                        <i className="ri-rocket-line"></i>
                                        <span className="hidden sm:inline">Start</span>
                                    </Button>
                                )}
                                {challenge.status === 'completed' && (
                                    <Button variant="secondary" size="sm" className="flex-1 text-xs lg:text-sm whitespace-nowrap" onClick={() => viewDetails(challenge._id)}>
                                        <i className="ri-eye-line"></i>
                                        <span className="hidden sm:inline">View Results</span>
                                    </Button>
                                )}

                                {/* DROPDOWN */}
                                <div className="relative">
                                    <Button
                                        data-more-button="true"
                                        variant="secondary"
                                        size="sm"
                                        onClick={(e) => handleMoreClick(challenge._id, e)}
                                        className="px-2 lg:px-3 whitespace-nowrap"
                                    >
                                        <i className="ri-more-line"></i>
                                    </Button>

                                    {activeDropdown === challenge._id && (
                                        <div
                                            ref={(el) => setDropdownRef(challenge._id, el)}
                                            className="absolute right-0 top-full mt-2 bg-slate-800 border border-white/20 rounded-lg shadow-xl z-50 min-w-48"
                                        >
                                            <div className="p-2">
                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        editChallenge(challenge);
                                                    }}
                                                    className="w-full text-left px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors flex items-center gap-2 text-sm"
                                                >
                                                    <i className="ri-edit-line"></i>
                                                    Edit Challenge
                                                </button>

                                                {challenge.status === 'completed' && (
                                                    <button
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            restartChallenge(challenge._id);
                                                        }}
                                                        className="w-full text-left px-3 py-2 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-400/10 rounded transition-colors flex items-center gap-2 text-sm"
                                                    >
                                                        <i className="ri-restart-line"></i>
                                                        Restart Challenge
                                                    </button>
                                                )}

                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        viewDetails(challenge._id);
                                                    }}
                                                    className="w-full text-left px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors flex items-center gap-2 text-sm"
                                                >
                                                    <i className="ri-bar-chart-line"></i>
                                                    View Details
                                                </button>

                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        confirmDeleteChallenge(challenge);
                                                    }}
                                                    className="w-full text-left px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded transition-colors flex items-center gap-2 text-sm"
                                                >
                                                    <i className="ri-delete-bin-line"></i>
                                                    Delete Challenge
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Modals */}
                {showCreateForm && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl lg:text-2xl font-bold text-white">Create New Challenge</h2>
                                <button
                                    onClick={() => setShowCreateForm(false)}
                                    className="text-white/60 hover:text-white cursor-pointer"
                                >
                                    <i className="ri-close-line text-xl"></i>
                                </button>
                            </div>

                            <div className="space-y-4 lg:space-y-6">
                                {/* Challenge Name */}
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-2">Challenge Name</label>
                                    <input
                                        type="text"
                                        value={newChallenge.name}
                                        onChange={(e) => setNewChallenge({...newChallenge, name: e.target.value})}
                                        placeholder="e.g., 30-Day Morning Routine"
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm lg:text-base"
                                    />
                                </div>

                                {/* Duration */}
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-2">Duration (days)</label>
                                    <input
                                        type="number"
                                        value={newChallenge.duration}
                                        onChange={(e) => setNewChallenge({...newChallenge, duration: parseInt(e.target.value)})}
                                        min="1"
                                        max="365"
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition-colors text-sm lg:text-base"
                                    />
                                </div>

                                {/* Daily Tasks */}
                                <div>
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                                        <label className="text-white/80 text-sm font-medium">Daily Tasks</label>
                                        <Button variant="secondary" size="sm" onClick={addTask} className="whitespace-nowrap">
                                            <i className="ri-add-line"></i>
                                            Add Task
                                        </Button>
                                    </div>
                                    <div className="space-y-3">
                                        {newChallenge.tasks.map((task, index) => (
                                            <div key={index} className="flex gap-2">
                                                <input
                                                    type="text"
                                                    value={task}
                                                    onChange={(e) => updateTask(index, e.target.value)}
                                                    placeholder={`Task ${index + 1}`}
                                                    className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm lg:text-base"
                                                />
                                                {newChallenge.tasks.length > 1 && (
                                                    <button
                                                        onClick={() => removeTask(index)}
                                                        className="px-3 py-3 text-red-400 hover:text-red-300 cursor-pointer flex-shrink-0"
                                                    >
                                                        <i className="ri-delete-bin-line"></i>
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Penalty */}
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-2">Penalty for Failure</label>
                                    <input
                                        type="text"
                                        value={newChallenge.penalty}
                                        onChange={(e) => setNewChallenge({...newChallenge, penalty: e.target.value})}
                                        placeholder="e.g., 50 push-ups, Donate $10, Cold shower"
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm lg:text-base"
                                    />
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                    <Button variant="secondary" onClick={() => setShowCreateForm(false)} className="flex-1 whitespace-nowrap">
                                        Cancel
                                    </Button>
                                    <Button
                                        variant="primary"
                                        onClick={createChallenge}
                                        disabled={!newChallenge.name || !newChallenge.penalty || newChallenge.tasks.every(task => !task.trim())}
                                        className="flex-1 whitespace-nowrap"
                                    >
                                        <i className="ri-rocket-line"></i>
                                        Create Challenge
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </div>
                )}

                {/* Edit Challenge Modal */}
                {showEditForm && selectedChallenge && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl lg:text-2xl font-bold text-white">Edit Challenge</h2>
                                <button
                                    onClick={() => setShowEditForm(false)}
                                    className="text-white/60 hover:text-white cursor-pointer"
                                >
                                    <i className="ri-close-line text-xl"></i>
                                </button>
                            </div>

                            <div className="space-y-4 lg:space-y-6">
                                {/* Challenge Name */}
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-2">Challenge Name</label>
                                    <input
                                        type="text"
                                        value={newChallenge.name}
                                        onChange={(e) => setNewChallenge({...newChallenge, name: e.target.value})}
                                        placeholder="e.g., 30-Day Morning Routine"
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm lg:text-base"
                                    />
                                </div>

                                {/* Duration */}
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-2">Duration (days)</label>
                                    <input
                                        type="number"
                                        value={newChallenge.duration}
                                        onChange={(e) => setNewChallenge({...newChallenge, duration: parseInt(e.target.value)})}
                                        min="1"
                                        max="365"
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition-colors text-sm lg:text-base"
                                    />
                                </div>

                                {/* Daily Tasks */}
                                <div>
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                                        <label className="text-white/80 text-sm font-medium">Daily Tasks</label>
                                        <Button variant="secondary" size="sm" onClick={addTask} className="whitespace-nowrap">
                                            <i className="ri-add-line"></i>
                                            Add Task
                                        </Button>
                                    </div>
                                    <div className="space-y-3">
                                        {newChallenge.tasks.map((task, index) => (
                                            <div key={index} className="flex gap-2">
                                                <input
                                                    type="text"
                                                    value={task}
                                                    onChange={(e) => updateTask(index, e.target.value)}
                                                    placeholder={`Task ${index + 1}`}
                                                    className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm lg:text-base"
                                                />
                                                {newChallenge.tasks.length > 1 && (
                                                    <button
                                                        onClick={() => removeTask(index)}
                                                        className="px-3 py-3 text-red-400 hover:text-red-300 cursor-pointer flex-shrink-0"
                                                    >
                                                        <i className="ri-delete-bin-line"></i>
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Penalty */}
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-2">Penalty for Failure</label>
                                    <input
                                        type="text"
                                        value={newChallenge.penalty}
                                        onChange={(e) => setNewChallenge({...newChallenge, penalty: e.target.value})}
                                        placeholder="e.g., 50 push-ups, Donate $10, Cold shower"
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm lg:text-base"
                                    />
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                    <Button variant="secondary" onClick={() => setShowEditForm(false)} className="flex-1 whitespace-nowrap">
                                        Cancel
                                    </Button>
                                    <Button
                                        variant="primary"
                                        onClick={saveEditChallenge}
                                        disabled={!newChallenge.name || !newChallenge.penalty || newChallenge.tasks.every(task => !task.trim())}
                                        className="flex-1 whitespace-nowrap"
                                    >
                                        <i className="ri-save-line"></i>
                                        Save Changes
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </div>
                )}

                {/* Delete Confirmation Modal */}
                {showDeleteModal && selectedChallenge && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <Card className="max-w-md w-full">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className="ri-delete-bin-line text-red-400 text-2xl"></i>
                                </div>
                                <h2 className="text-xl font-bold text-white mb-2">Delete Challenge</h2>
                                <p className="text-white/70 mb-6 text-sm lg:text-base">
                                    {deleteConfirmationText}
                                </p>
                                <div className="flex gap-3">
                                    <Button variant="secondary" onClick={() => setShowDeleteModal(false)} className="flex-1 whitespace-nowrap">
                                        Cancel
                                    </Button>
                                    <Button variant="danger" onClick={deleteChallenge} className="flex-1 whitespace-nowrap">
                                        <i className="ri-delete-bin-line"></i>
                                        Delete
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </div>
                )}
            </div>
        </div>
    );
}