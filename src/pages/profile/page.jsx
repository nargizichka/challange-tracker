import { useState, useEffect } from 'react';
import Card from '../../components/base/Card.jsx';
import Button from '../../components/base/Button.jsx';
import Sidebar from '../../components/feature/Sidebar.jsx';
import TopBar from '../../components/feature/Topbar.jsx';
import profileRequests from './requests.js';

export default function Profile() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalChallenges: 0,
        completedChallenges: 0,
        currentStreak: 0,
        longestStreak: 0
    });

    const [isEditing, setIsEditing] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [editForm, setEditForm] = useState({
        fullName: '',
        email: '',
        gender: '',
        birthday: ''
    });

    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [saving, setSaving] = useState(false);

    // Load user data
    useEffect(() => {
        fetchUserData();
    }, []);

    const fetchUserData = async () => {
        try {
            setLoading(true);
            const [profileResponse, statsResponse] = await Promise.all([
                profileRequests.getProfile(),
                profileRequests.getStats()
            ]);

            const userData = profileResponse.user;
            setUser(userData);
            setEditForm({
                fullName: userData.fullName,
                email: userData.email,
                gender: userData.gender,
                birthday: userData.birthday ? userData.birthday.split('T')[0] : ''
            });
            setStats(statsResponse);
        } catch (error) {
            console.error('Error fetching user data:', error);
            alert('Failed to load user data');
        } finally {
            setLoading(false);
        }
    };

    const handleSaveProfile = async () => {
        try {
            setSaving(true);
            const response = await profileRequests.updateProfile(editForm);
            setUser(response.user);
            setIsEditing(false);
            alert('Profile updated successfully!');
        } catch (error) {
            console.error('Profile update error:', error);
            if (error.response?.data?.message) {
                alert(error.response.data.message);
            } else {
                alert('Failed to update profile');
            }
        } finally {
            setSaving(false);
        }
    };

    const handleChangePassword = async () => {
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            alert('New passwords do not match!');
            return;
        }
        if (passwordForm.newPassword.length < 6) {
            alert('Password must be at least 6 characters long!');
            return;
        }

        try {
            setSaving(true);
            await profileRequests.changePassword(passwordForm);
            setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setShowPasswordModal(false);
            alert('Password changed successfully!');
        } catch (error) {
            console.error('Password change error:', error);
            if (error.response?.data?.message) {
                alert(error.response.data.message);
            } else {
                alert('Failed to change password');
            }
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = async () => {
        if (window.confirm('Are you sure you want to logout?')) {
            try {
                setSaving(true);
                await profileRequests.logout();

                // Redirect to login page
                window.location.href = '/login';
            } catch (error) {
                console.error('Logout error:', error);
                // Even if there's an error, clear tokens and redirect
                window.location.href = '/login';
            }
        }
    };

    const motivationalQuotes = [
        "Discipline is the bridge between goals and accomplishment.",
        "Small daily efforts lead to big results over time.",
        "The pain of discipline weighs ounces, but the pain of regret weighs tons.",
        "Champions aren't made in the ring. They are made in their training."
    ];

    const todaysQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
                <div className="text-white text-xl">Loading...</div>
            </div>
        );
    }

    // User data not available
    if (!user) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
                <div className="text-white text-xl">Error loading user data</div>
            </div>
        );
    }

    // Gender display text
    const getGenderDisplayText = (gender) => {
        switch (gender) {
            case 'Male': return 'Male';
            case 'Female': return 'Female';
            case 'Other': return 'Other';
            case 'Prefer not to say': return 'Prefer not to say';
            default: return 'Not specified';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex">
            <div className="flex-1 flex flex-col min-w-0">
                <div className="flex-1 p-4 lg:p-8 overflow-auto">
                    <div className="max-w-4xl mx-auto">
                        {/* Header */}
                        <div className="text-center mb-6 md:mb-8">
                            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Profile</h1>
                            <p className="text-white/70 text-sm md:text-base">Manage your personal information</p>
                        </div>

                        {/* Motivational Quote */}
                        <Card className="mb-6 md:mb-8 text-center">
                            <div className="flex items-center justify-center gap-2 mb-3">
                                <i className="ri-double-quotes-l text-cyan-400 text-lg md:text-xl"></i>
                                <h3 className="text-lg md:text-xl font-semibold text-white">Today's Inspiration</h3>
                            </div>
                            <p className="text-white/90 italic text-sm md:text-base">{todaysQuote}</p>
                        </Card>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                            {/* Profile Stats */}
                            <div className="lg:col-span-1">
                                <Card className="text-center mb-6">
                                    <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <i className="ri-user-line text-white text-2xl md:text-3xl"></i>
                                    </div>
                                    <h2 className="text-xl md:text-2xl font-bold text-white mb-2">{user.fullName}</h2>
                                    <p className="text-white/60 text-sm md:text-base mb-4">{user.email}</p>

                                    <div className="grid grid-cols-2 gap-4 mt-6">
                                        <div className="text-center">
                                            <div className="text-xl md:text-2xl font-bold text-cyan-400">{stats.currentStreak}</div>
                                            <div className="text-white/60 text-xs md:text-sm">Current Streak</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-xl md:text-2xl font-bold text-emerald-400">{stats.completedChallenges}</div>
                                            <div className="text-white/60 text-xs md:text-sm">Completed</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-xl md:text-2xl font-bold text-violet-400">{stats.longestStreak}</div>
                                            <div className="text-white/60 text-xs md:text-sm">Longest Streak</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-xl md:text-2xl font-bold text-orange-400">{stats.totalChallenges}</div>
                                            <div className="text-white/60 text-xs md:text-sm">Total Challenges</div>
                                        </div>
                                    </div>
                                </Card>

                                {/* Quick Actions */}
                                <Card>
                                    <h3 className="text-lg md:text-xl font-semibold text-white mb-4">Quick Actions</h3>
                                    <div className="space-y-3">
                                        <Button
                                            variant="secondary"
                                            className="w-full justify-start text-sm md:text-base whitespace-nowrap"
                                            onClick={() => setShowPasswordModal(true)}
                                            disabled={saving}
                                        >
                                            <i className="ri-lock-line"></i>
                                            Change Password
                                        </Button>
                                        <Button
                                            variant="danger"
                                            className="w-full justify-start text-sm md:text-base whitespace-nowrap"
                                            onClick={handleLogout}
                                            disabled={saving}
                                        >
                                            <i className="ri-logout-box-line"></i>
                                            Logout
                                        </Button>
                                    </div>
                                </Card>
                            </div>

                            {/* Profile Information */}
                            <div className="lg:col-span-2">
                                <Card>
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                                        <h3 className="text-xl md:text-2xl font-semibold text-white">Personal Information</h3>
                                        {!isEditing ? (
                                            <Button
                                                variant="primary"
                                                onClick={() => setIsEditing(true)}
                                                className="text-sm md:text-base whitespace-nowrap"
                                                disabled={saving}
                                            >
                                                <i className="ri-edit-line"></i>
                                                Edit
                                            </Button>
                                        ) : (
                                            <div className="flex gap-2">
                                                <Button
                                                    variant="secondary"
                                                    onClick={() => {
                                                        setIsEditing(false);
                                                        setEditForm({
                                                            fullName: user.fullName,
                                                            email: user.email,
                                                            gender: user.gender,
                                                            birthday: user.birthday ? user.birthday.split('T')[0] : ''
                                                        });
                                                    }}
                                                    size="sm"
                                                    className="whitespace-nowrap"
                                                    disabled={saving}
                                                >
                                                    Cancel
                                                </Button>
                                                <Button
                                                    variant="success"
                                                    onClick={handleSaveProfile}
                                                    size="sm"
                                                    className="whitespace-nowrap"
                                                    disabled={saving}
                                                >
                                                    <i className="ri-save-line"></i>
                                                    {saving ? 'Saving...' : 'Save'}
                                                </Button>
                                            </div>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Full Name */}
                                        <div>
                                            <label className="block text-white/80 text-sm font-medium mb-2">Full Name</label>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    value={editForm.fullName}
                                                    onChange={(e) => setEditForm({...editForm, fullName: e.target.value})}
                                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm md:text-base"
                                                    disabled={saving}
                                                />
                                            ) : (
                                                <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm md:text-base">
                                                    {user.fullName}
                                                </div>
                                            )}
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label className="block text-white/80 text-sm font-medium mb-2">Email</label>
                                            {isEditing ? (
                                                <input
                                                    type="email"
                                                    value={editForm.email}
                                                    onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm md:text-base"
                                                    disabled={saving}
                                                />
                                            ) : (
                                                <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm md:text-base">
                                                    {user.email}
                                                </div>
                                            )}
                                        </div>

                                        {/* Gender */}
                                        <div>
                                            <label className="block text-white/80 text-sm font-medium mb-2">Gender</label>
                                            {isEditing ? (
                                                <select
                                                    value={editForm.gender}
                                                    onChange={(e) => setEditForm({...editForm, gender: e.target.value})}
                                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition-colors pr-8 text-sm md:text-base"
                                                    disabled={saving}
                                                >
                                                    <option value="Male" className="bg-slate-800">Male</option>
                                                    <option value="Female" className="bg-slate-800">Female</option>
                                                    <option value="Other" className="bg-slate-800">Other</option>
                                                    <option value="Prefer not to say" className="bg-slate-800">Prefer not to say</option>
                                                </select>
                                            ) : (
                                                <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm md:text-base">
                                                    {getGenderDisplayText(user.gender)}
                                                </div>
                                            )}
                                        </div>

                                        {/* Birthday */}
                                        <div>
                                            <label className="block text-white/80 text-sm font-medium mb-2">Birthday</label>
                                            {isEditing ? (
                                                <input
                                                    type="date"
                                                    value={editForm.birthday}
                                                    onChange={(e) => setEditForm({...editForm, birthday: e.target.value})}
                                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition-colors text-sm md:text-base"
                                                    disabled={saving}
                                                />
                                            ) : (
                                                <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm md:text-base">
                                                    {user.birthday ? new Date(user.birthday).toLocaleDateString('en-US') : 'Not specified'}
                                                </div>
                                            )}
                                        </div>

                                        {/* Join Date */}
                                        <div className="md:col-span-2">
                                            <label className="block text-white/80 text-sm font-medium mb-2">Join Date</label>
                                            <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/60 text-sm md:text-base">
                                                {user.joinDate ? new Date(user.joinDate).toLocaleDateString('en-US') : 'Not specified'}
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </div>

                        {/* Password Change Modal */}
                        {showPasswordModal && (
                            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                                <Card className="max-w-md w-full">
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-xl md:text-2xl font-bold text-white">Change Password</h2>
                                        <button
                                            onClick={() => setShowPasswordModal(false)}
                                            className="text-white/60 hover:text-white cursor-pointer"
                                            disabled={saving}
                                        >
                                            <i className="ri-close-line text-xl"></i>
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        {/* Current Password */}
                                        <div>
                                            <label className="block text-white/80 text-sm font-medium mb-2">Current Password</label>
                                            <div className="relative">
                                                <input
                                                    type={showCurrentPassword ? "text" : "password"}
                                                    value={passwordForm.currentPassword}
                                                    onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                                                    className="w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm md:text-base"
                                                    placeholder="Enter your current password"
                                                    disabled={saving}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white cursor-pointer"
                                                    disabled={saving}
                                                >
                                                    <i className={showCurrentPassword ? "ri-eye-off-line" : "ri-eye-line"}></i>
                                                </button>
                                            </div>
                                        </div>

                                        {/* New Password */}
                                        <div>
                                            <label className="block text-white/80 text-sm font-medium mb-2">New Password</label>
                                            <div className="relative">
                                                <input
                                                    type={showNewPassword ? "text" : "password"}
                                                    value={passwordForm.newPassword}
                                                    onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                                                    className="w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm md:text-base"
                                                    placeholder="Enter your new password"
                                                    disabled={saving}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white cursor-pointer"
                                                    disabled={saving}
                                                >
                                                    <i className={showNewPassword ? "ri-eye-off-line" : "ri-eye-line"}></i>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Confirm Password */}
                                        <div>
                                            <label className="block text-white/80 text-sm font-medium mb-2">Confirm Password</label>
                                            <div className="relative">
                                                <input
                                                    type={showConfirmPassword ? "text" : "password"}
                                                    value={passwordForm.confirmPassword}
                                                    onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                                                    className="w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-cyan-400 transition-colors text-sm md:text-base"
                                                    placeholder="Re-enter your new password"
                                                    disabled={saving}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white cursor-pointer"
                                                    disabled={saving}
                                                >
                                                    <i className={showConfirmPassword ? "ri-eye-off-line" : "ri-eye-line"}></i>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Password Requirements */}
                                        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-3">
                                            <h4 className="text-cyan-400 text-sm font-medium mb-2">Password Requirements:</h4>
                                            <ul className="text-white/70 text-xs space-y-1">
                                                <li>• At least 6 characters</li>
                                                <li>• Uppercase and lowercase letters</li>
                                                <li>• At least one number</li>
                                                <li>• Special characters recommended</li>
                                            </ul>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex gap-3 pt-4">
                                            <Button
                                                variant="secondary"
                                                onClick={() => setShowPasswordModal(false)}
                                                className="flex-1 whitespace-nowrap"
                                                disabled={saving}
                                            >
                                                Cancel
                                            </Button>
                                            <Button
                                                variant="primary"
                                                onClick={handleChangePassword}
                                                disabled={!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword || saving}
                                                className="flex-1 whitespace-nowrap"
                                            >
                                                <i className="ri-save-line"></i>
                                                {saving ? 'Saving...' : 'Save'}
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}