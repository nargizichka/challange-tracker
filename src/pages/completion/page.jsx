
import { useState, useEffect } from 'react';
import Card from '../../components/base/Card.jsx';
import Button from '../../components/base/Button.jsx';

export default function Completion() {
    const [showConfetti, setShowConfetti] = useState(true);
    const [animationPhase, setAnimationPhase] = useState(0);

    useEffect(() => {
        const timer1 = setTimeout(() => setAnimationPhase(1), 500);
        const timer2 = setTimeout(() => setAnimationPhase(2), 1500);
        const timer3 = setTimeout(() => setShowConfetti(false), 5000);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
        };
    }, []);

    const challengeData = {
        name: "14-Day Focus Master",
        duration: 14,
        completedDays: 14,
        totalTasks: 56,
        completedTasks: 52,
        successRate: 93,
        streak: 12,
        startDate: "Jan 15, 2024",
        endDate: "Jan 29, 2024"
    };

    const highlights = [
        { icon: "ri-fire-line", label: "Longest Streak", value: "12 days", color: "text-orange-400" },
        { icon: "ri-target-line", label: "Success Rate", value: "93%", color: "text-emerald-400" },
        { icon: "ri-checkbox-circle-line", label: "Tasks Completed", value: "52/56", color: "text-cyan-400" },
        { icon: "ri-calendar-check-line", label: "Perfect Days", value: "10", color: "text-violet-400" }
    ];

    const achievements = [
        { name: "Focus Master", description: "Completed Focus Challenge", icon: "ri-focus-3-line" },
        { name: "Consistency King", description: "12-day streak achieved", icon: "ri-fire-line" },
        { name: "Task Crusher", description: "90%+ completion rate", icon: "ri-checkbox-circle-line" }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0">
                <div className="absolute top-20 left-20 w-32 h-32 bg-cyan-500/10 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute top-40 right-32 w-24 h-24 bg-violet-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
                <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-emerald-500/10 rounded-full blur-xl animate-pulse delay-2000"></div>
            </div>

            {/* Confetti Effect */}
            {showConfetti && (
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(50)].map((_, i) => (
                        <div
                            key={i}
                            className={`absolute w-2 h-2 bg-gradient-to-r ${
                                i % 4 === 0 ? 'from-cyan-400 to-blue-500' :
                                    i % 4 === 1 ? 'from-emerald-400 to-teal-500' :
                                        i % 4 === 2 ? 'from-violet-400 to-purple-500' :
                                            'from-yellow-400 to-orange-500'
                            } rounded-full animate-bounce`}
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 2}s`,
                                animationDuration: `${2 + Math.random() * 2}s`
                            }}
                        />
                    ))}
                </div>
            )}

            <div className="relative z-10 p-8">
                <div className="max-w-4xl mx-auto">
                    {/* Main Celebration */}
                    <div className="text-center mb-12">
                        <div className={`transition-all duration-1000 ${animationPhase >= 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <div className="text-8xl mb-6">🎉</div>
                            <h1 className="text-6xl font-bold text-white mb-4">
                                Congratulations!
                            </h1>
                            <p className="text-2xl text-cyan-400 font-medium mb-2">
                                You completed the challenge!
                            </p>
                            <p className="text-white/70 text-lg">
                                {challengeData.name} • {challengeData.duration} Days
                            </p>
                        </div>
                    </div>

                    {/* Challenge Summary */}
                    <div className={`transition-all duration-1000 delay-500 ${animationPhase >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <Card className="mb-8 text-center" glow>
                            <h2 className="text-2xl font-bold text-white mb-6">Challenge Summary</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                {highlights.map((highlight, index) => (
                                    <div key={index} className="text-center">
                                        <div className={`w-16 h-16 mx-auto mb-3 rounded-full bg-white/10 flex items-center justify-center ${highlight.color}`}>
                                            <i className={`${highlight.icon} text-2xl`}></i>
                                        </div>
                                        <div className={`text-2xl font-bold mb-1 ${highlight.color}`}>
                                            {highlight.value}
                                        </div>
                                        <div className="text-white/60 text-sm">
                                            {highlight.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Achievements Unlocked */}
                    <div className={`transition-all duration-1000 delay-1000 ${animationPhase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <Card className="mb-8">
                            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <i className="ri-award-line text-yellow-400"></i>
                                Achievements Unlocked
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {achievements.map((achievement, index) => (
                                    <div key={index} className="p-4 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-xl text-center">
                                        <div className="w-12 h-12 mx-auto mb-3 bg-yellow-500/20 rounded-full flex items-center justify-center">
                                            <i className={`${achievement.icon} text-yellow-400 text-xl`}></i>
                                        </div>
                                        <h3 className="text-yellow-400 font-semibold mb-1">{achievement.name}</h3>
                                        <p className="text-white/70 text-sm">{achievement.description}</p>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Motivational Quote */}
                    <div className={`transition-all duration-1000 delay-1500 ${animationPhase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <Card className="mb-8 text-center">
                            <i className="ri-double-quotes-l text-cyan-400 text-4xl mb-4"></i>
                            <p className="text-xl text-white/90 italic font-medium mb-4">
                                "Discipline is the bridge between goals and accomplishment. You've crossed that bridge with excellence."
                            </p>
                            <p className="text-white/60">— Jim Rohn</p>
                        </Card>
                    </div>

                    {/* Action Buttons */}
                    <div className={`transition-all duration-1000 delay-2000 ${animationPhase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button variant="primary" size="lg">
                                <i className="ri-restart-line"></i>
                                Start New Challenge
                            </Button>
                            <Button variant="secondary" size="lg">
                                <i className="ri-download-line"></i>
                                Export Results
                            </Button>
                            <Button variant="secondary" size="lg">
                                <i className="ri-share-line"></i>
                                Share Achievement
                            </Button>
                        </div>
                    </div>

                    {/* Challenge Details */}
                    <div className={`transition-all duration-1000 delay-2500 ${animationPhase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        <Card className="mt-8">
                            <h3 className="text-lg font-semibold text-white mb-4">Challenge Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <div className="space-y-3">
                                        <div className="flex justify-between">
                                            <span className="text-white/70">Challenge Name:</span>
                                            <span className="text-white font-medium">{challengeData.name}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-white/70">Duration:</span>
                                            <span className="text-white font-medium">{challengeData.duration} days</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-white/70">Start Date:</span>
                                            <span className="text-white font-medium">{challengeData.startDate}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-white/70">End Date:</span>
                                            <span className="text-white font-medium">{challengeData.endDate}</span>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="space-y-3">
                                        <div className="flex justify-between">
                                            <span className="text-white/70">Days Completed:</span>
                                            <span className="text-emerald-400 font-medium">{challengeData.completedDays}/{challengeData.duration}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-white/70">Tasks Completed:</span>
                                            <span className="text-cyan-400 font-medium">{challengeData.completedTasks}/{challengeData.totalTasks}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-white/70">Success Rate:</span>
                                            <span className="text-violet-400 font-medium">{challengeData.successRate}%</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-white/70">Final Streak:</span>
                                            <span className="text-orange-400 font-medium">{challengeData.streak} days</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
