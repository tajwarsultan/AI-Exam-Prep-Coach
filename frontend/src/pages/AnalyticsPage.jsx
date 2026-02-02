import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../hooks/useAppContext';
import { HiOutlineTrendingUp, HiOutlineCalendar, HiOutlineCheckCircle, HiOutlineClock, HiOutlineFire, HiOutlineBadgeCheck, HiSparkles, HiShieldCheck } from 'react-icons/hi';
import { Card, Badge, GradientText, Button } from '../components/ui';
import { useNavigate } from 'react-router-dom';

const AnalyticsPage = () => {
    const { state } = useAppContext();
    const { revisionPlan, examDate } = state;
    const navigate = useNavigate();

    const stats = useMemo(() => {
        if (!revisionPlan || revisionPlan.length === 0) return null;

        const totalItems = revisionPlan.length;
        const completedItems = revisionPlan.filter(item => item.completed).length;
        const completionRate = Math.round((completedItems / totalItems) * 100);

        const completionByDate = revisionPlan
            .filter(item => item.completed && item.completedAt)
            .reduce((acc, item) => {
                const date = item.completedAt.split('T')[0];
                acc[date] = (acc[date] || 0) + 1;
                return acc;
            }, {});

        const sortedDates = Object.keys(completionByDate).sort();
        let currentStreak = 0;
        if (sortedDates.length > 0) {
            const today = new Date().toISOString().split('T')[0];
            let checkDate = new Date();
            if (!completionByDate[today]) {
                checkDate.setDate(checkDate.getDate() - 1);
            }
            while (true) {
                const dateStr = checkDate.toISOString().split('T')[0];
                if (completionByDate[dateStr]) {
                    currentStreak++;
                    checkDate.setDate(checkDate.getDate() - 1);
                } else {
                    break;
                }
            }
        }

        const daysLeft = examDate ? Math.ceil((new Date(examDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0;

        return {
            totalItems,
            completedItems,
            completionRate,
            currentStreak,
            daysLeft,
            completionByDate
        };
    }, [revisionPlan, examDate]);

    if (!stats) {
        return (
            <div className="max-w-4xl mx-auto py-32 px-4 text-center">
                <Card className="!p-20 space-y-10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-primary-500/5 rounded-full -mr-40 -mt-40 blur-[100px]" />
                    <div className="w-24 h-24 bg-primary-500/10 rounded-[10px] flex items-center justify-center mx-auto shadow-inner text-primary-500">
                        <HiShieldCheck className="w-12 h-12" />
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-4xl font-black text-surface-900 dark:text-white leading-[1.1] uppercase tracking-tighter">Performance Hub <br /> <GradientText>Disconnected</GradientText></h2>
                        <p className="text-surface-600 dark:text-surface-400 text-lg font-medium max-w-sm mx-auto opacity-70">Strategic intelligence mapping requires an active deployment plan. Initialize your roadmap to begin data harvesting.</p>
                    </div>
                    <Button onClick={() => navigate('/')} className="!px-12 !py-4">Initialize System Strategy</Button>
                </Card>
            </div>
        );
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.95, y: 20 },
        visible: { opacity: 1, scale: 1, y: 0 }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-7xl mx-auto py-24 px-4 space-y-20 pt-16"
        >
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
                <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                        <Badge variant="primary">Real-time Intelligence Active</Badge>
                    </div>
                    <h1 className="text-6xl font-black tracking-tight text-surface-900 dark:text-white leading-none uppercase">
                        Performance <br />
                        <GradientText>Intelligence</GradientText>
                    </h1>
                    <p className="text-surface-600 dark:text-surface-400 text-xl font-medium max-w-xl opacity-70">Deconstructing your academic trajectory through high-density kinetic metrics.</p>
                </div>

                <div className="hidden lg:flex items-center gap-6 p-8 rounded-[10px] bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/5 shadow-2xl">
                    <div className="text-right">
                        <div className="text-[10px] font-black text-surface-400 uppercase tracking-widest">Mastery Velocity</div>
                        <div className="text-2xl font-black text-primary-500">OPTIMIZED</div>
                    </div>
                </div>
            </div>

            {/* Tactical Stats Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { icon: HiOutlineCheckCircle, label: 'Execution', value: `${stats.completedItems}/${stats.totalItems}`, color: 'text-primary-500', bg: 'bg-primary-500/10' },
                    { icon: HiOutlineTrendingUp, label: 'Efficiency', value: `${stats.completionRate}%`, color: 'text-green-500', bg: 'bg-green-500/10' },
                    { icon: HiOutlineFire, label: 'Momentum', value: `${stats.currentStreak} Days`, color: 'text-accent-500', bg: 'bg-accent-500/10' },
                    { icon: HiOutlineCalendar, label: 'Deployment', value: `${stats.daysLeft} Days`, color: 'text-purple-500', bg: 'bg-purple-500/10' }
                ].map((s, idx) => (
                    <motion.div key={idx} variants={itemVariants} whileHover={{ y: -8 }}>
                        <Card className="!p-10 relative overflow-hidden group h-full border-white/5 hover:border-primary-500/20 transition-all duration-500">
                            <div className={`absolute -right-8 -bottom-8 w-32 h-32 ${s.bg} rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000 opacity-30`} />
                            <s.icon className={`w-12 h-12 ${s.color} mb-8 opacity-40 group-hover:opacity-100 transition-opacity`} />
                            <div className="space-y-2 relative">
                                <div className="text-5xl font-black text-surface-900 dark:text-white tracking-tighter uppercase">{s.value}</div>
                                <div className="text-[10px] font-black text-surface-500 uppercase tracking-[0.3em] leading-none ml-1 opacity-60">{s.label}</div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Deployment Heatmap / Activity */}
                <div className="lg:col-span-8">
                    <Card className="!p-12 space-y-12 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-[80px] -mr-32 -mt-32" />
                        <div className="flex items-center justify-between relative">
                            <div className="space-y-2">
                                <h3 className="text-3xl font-black text-surface-900 dark:text-white uppercase tracking-tighter">Deployment Heatmap</h3>
                                <p className="text-[10px] font-black text-surface-500 uppercase tracking-widest leading-none">Kinetic movement over last 14 cycles</p>
                            </div>
                            <HiSparkles className="w-8 h-8 text-primary-500 opacity-20" />
                        </div>

                        <div className="h-72 flex items-end justify-between gap-4 pt-10 border-b border-white/10 relative">
                            {[...Array(14)].map((_, i) => {
                                const date = new Date();
                                date.setDate(date.getDate() - (13 - i));
                                const dateStr = date.toISOString().split('T')[0];
                                const count = stats.completionByDate[dateStr] || 0;
                                const height = count > 0 ? Math.min(100, (count / 3) * 100) : 10;

                                return (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-6 group relative">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${height}%` }}
                                            transition={{ duration: 1.5, delay: 0.05 * i, ease: "circOut" }}
                                            className={`w-full rounded-[10px] transition-all duration-500 relative ${count > 0 ? 'bg-primary-500 shadow-[0_0_20px_rgba(139,92,246,0.2)]' : 'bg-surface-100 dark:bg-white/5 opacity-40 hover:opacity-100'}`}
                                        >
                                            {count > 0 && (
                                                <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-surface-950 text-white text-[10px] py-2 px-4 rounded-[10px] opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap font-black shadow-2xl border border-white/10 translate-y-2 group-hover:translate-y-0">
                                                    {count} Milestones Cleared
                                                </div>
                                            )}
                                        </motion.div>
                                        <span className="text-[10px] font-black text-surface-400 rotate-45 mb-6 origin-left whitespace-nowrap opacity-40 group-hover:opacity-100 transition-opacity">
                                            {date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }).toUpperCase()}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </Card>
                </div>

                {/* Tactical Milestones */}
                <div className="lg:col-span-4">
                    <Card className="!p-12 space-y-12 h-full">
                        <div className="space-y-2">
                            <h3 className="text-3xl font-black text-surface-900 dark:text-white uppercase tracking-tighter">Milestones</h3>
                            <p className="text-[10px] font-black text-surface-500 uppercase tracking-widest leading-none">Achievement Protocol Synchronized</p>
                        </div>
                        <div className="space-y-10">
                            <AchievementItem
                                icon={<HiOutlineBadgeCheck />}
                                title="Execution Engine"
                                description="Initialization Phase (3 topics)"
                                progress={Math.min(100, (stats.completedItems / 3) * 100)}
                                isUnlocked={stats.completedItems >= 3}
                            />
                            <AchievementItem
                                icon={<HiOutlineFire />}
                                title="Thermal Inertia"
                                description="Steady study friction (3 days)"
                                progress={Math.min(100, (stats.currentStreak / 3) * 100)}
                                isUnlocked={stats.currentStreak >= 3}
                            />
                            <AchievementItem
                                icon={<HiOutlineTrendingUp />}
                                title="Strategic Apex"
                                description="Majority Mastery (50% complete)"
                                progress={Math.min(100, (stats.completionRate / 50) * 100)}
                                isUnlocked={stats.completionRate >= 50}
                            />
                            <AchievementItem
                                icon={<HiSparkles />}
                                title="Elite Synchrony"
                                description="Critical Mass Reached (100%)"
                                progress={stats.completionRate}
                                isUnlocked={stats.completionRate === 100}
                            />
                        </div>
                    </Card>
                </div>
            </div>

            {/* Cognitive Mastery Grid */}
            <Card className="!p-16 space-y-16 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-2">
                        <h3 className="text-4xl font-black text-surface-900 dark:text-white uppercase tracking-tighter">Subject Analysis Matrix</h3>
                        <p className="text-[10px] font-black text-surface-500 uppercase tracking-widest leading-none">Granular Intelligence breakdown per sector</p>
                    </div>
                    <Badge variant="accent">Audit Phase Ready</Badge>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-24 gap-y-12">
                    {revisionPlan.map((topic, i) => (
                        <div key={i} className="flex items-center justify-between group relative pb-6 border-b border-white/5 last:border-0 lg:[&:nth-last-child(2)]:border-0">
                            <div className="flex items-center gap-8 flex-1 min-w-0">
                                <div className={`w-4 h-4 rounded-full transition-all duration-700 ${topic.completed ? 'bg-primary-500 shadow-[0_0_15px_rgba(139,92,246,0.5)] scale-125' : 'bg-white/10 dark:bg-white/5'}`} />
                                <div className="space-y-1 truncate">
                                    <span className={`text-xl font-black transition-all duration-500 uppercase tracking-tight truncate block ${topic.completed ? 'text-surface-900 dark:text-white' : 'text-surface-500 opacity-40'}`}>{topic.title}</span>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-1 h-1 rounded-full ${topic.completed ? 'bg-primary-500' : 'bg-surface-300 opacity-20'}`} />
                                        <span className="text-[9px] font-black text-surface-400 uppercase tracking-widest">{topic.completed ? 'Synchronized' : 'Status Pending'}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-shrink-0">
                                <Badge variant={topic.completed ? 'green' : 'surface'}>
                                    {topic.completed ? 'Secured' : 'Locked'}
                                </Badge>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </motion.div>
    );
};

const AchievementItem = ({ icon, title, description, progress, isUnlocked }) => (
    <div className={`space-y-6 group ${isUnlocked ? 'opacity-100' : 'opacity-40'}`}>
        <div className="flex items-center gap-6">
            <div className={`w-16 h-16 rounded-[10px] bg-white dark:bg-white/5 border-2 flex items-center justify-center transition-all duration-700 text-2xl ${isUnlocked ? 'border-primary-500 shadow-xl shadow-primary-500/10 text-primary-500 scale-110 rotate-3' : 'border-white/10 text-surface-400'}`}>
                {icon}
            </div>
            <div className="space-y-1 flex-1">
                <h4 className="text-base font-black text-surface-900 dark:text-white uppercase tracking-tighter leading-none">{title}</h4>
                <p className="text-[9px] font-black text-surface-500 uppercase tracking-widest leading-none">{description}</p>
            </div>
            {isUnlocked ? (
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white scale-75">
                    <HiOutlineCheckCircle className="w-4 h-4" />
                </div>
            ) : null}
        </div>
        {!isUnlocked && (
            <div className="w-full h-1 bg-surface-100 dark:bg-white/5 rounded-full overflow-hidden ml-2">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                    className="h-full bg-primary-500 shadow-[0_0_10px_rgba(139,92,246,0.3)]"
                />
            </div>
        )}
    </div>
);

export default AnalyticsPage;
