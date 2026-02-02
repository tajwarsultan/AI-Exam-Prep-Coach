import PropTypes from 'prop-types';
import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../hooks/useAppContext';
import { shouldShowAdaptivePrompt } from '../utils/adaptiveScheduling';
import AdaptiveSchedulingPrompt from './AdaptiveSchedulingPrompt';
import MarkdownRenderer from './MarkdownRenderer';
import { HiOutlineCalendar, HiOutlineBookOpen, HiOutlineCollection, HiChevronRight, HiCheckCircle, HiOutlineClock, HiSparkles, HiTrendingUp, HiShieldCheck, HiArrowRight } from 'react-icons/hi';
import { generateICS, downloadICS } from '../utils/calendar';
import { Card, Button, Badge, GradientText } from './ui';

const RevisionPlan = () => {
  const { state, actions } = useAppContext();
  const navigate = useNavigate();
  const { revisionPlan, timeline, resources, studyTips, planStartDate, examDate, isAdaptiveMode, showAdaptivePrompt } = state;
  const { setShowAdaptivePrompt } = actions;

  useEffect(() => {
    if (planStartDate && examDate && revisionPlan.length > 0 && !isAdaptiveMode) {
      const shouldShow = shouldShowAdaptivePrompt(revisionPlan, planStartDate, examDate);
      if (shouldShow && !showAdaptivePrompt) {
        setShowAdaptivePrompt(true);
      }
    }
  }, [revisionPlan, planStartDate, examDate, isAdaptiveMode, showAdaptivePrompt, setShowAdaptivePrompt]);

  const stats = useMemo(() => {
    const totalSteps = revisionPlan.length;
    const completedSteps = revisionPlan.filter(s => s.completed).length;
    const percent = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
    const daysLeft = examDate ? Math.ceil((new Date(examDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0;
    return { totalSteps, completedSteps, percent, daysLeft };
  }, [revisionPlan, examDate]);

  if (!revisionPlan || revisionPlan.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-32 px-4">
        <Card className="text-center !p-16 !rounded-[10px] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary-500/5 rounded-full blur-[100px] -mr-40 -mt-40" />
          <div className="w-24 h-24 bg-primary-500/10 rounded-[10px] flex items-center justify-center mx-auto mb-10 shadow-inner text-primary-500">
            <HiShieldCheck className="w-12 h-12" />
          </div>
          <h2 className="text-4xl font-black text-surface-900 dark:text-white mb-6 uppercase tracking-tighter">Strategic Blueprint <br /> <GradientText>Required</GradientText></h2>
          <p className="text-surface-600 dark:text-surface-400 mb-12 max-w-sm mx-auto text-lg leading-relaxed font-medium opacity-70">
            Your roadmap to academic excellence is currently offline. Initialize a strategy to begin your trajectory.
          </p>
          <Button onClick={() => navigate('/')} className="!px-12 !py-4">Design New Roadmap</Button>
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
      className="space-y-20 pb-32"
    >
      {showAdaptivePrompt && <AdaptiveSchedulingPrompt onClose={() => setShowAdaptivePrompt(false)} />}

      {/* Strategic Command Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          <Card className="relative overflow-hidden !p-16 h-full flex flex-col justify-between group !rounded-[10px] border-white/5 bg-white/40 dark:bg-white/5 backdrop-blur-3xl shadow-2xl">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-500/5 rounded-full blur-[100px] group-hover:bg-primary-500/10 transition-colors duration-1000" />

            <div className="relative">
              <div className="flex items-center gap-4 mb-10">
                <Badge variant="primary">Strategy Hub Active</Badge>
                {isAdaptiveMode && <Badge variant="accent">Adaptive Engine On</Badge>}
                <div className="flex items-center gap-2 text-green-500 text-[10px] font-black uppercase tracking-widest leading-none ml-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Realtime Sync
                </div>
              </div>

              <h1 className="text-6xl font-black tracking-tight text-surface-900 dark:text-white mb-8 leading-[1] uppercase max-w-2xl">
                Mastering <br />
                <GradientText>Deployment Strategy</GradientText>
              </h1>

              <p className="text-surface-600 dark:text-surface-400 max-w-xl text-xl leading-relaxed font-medium opacity-80">
                {isAdaptiveMode
                  ? "Dynamic scheduling active. System is auto-optimizing your milestones based on current performance velocity."
                  : "Consistency protocol established. Adhering to this blueprint places you in the elite 5% of prepared candidates."}
              </p>
            </div>

            <div className="relative mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { label: 'Milestones', value: stats.totalSteps, color: 'text-primary-500', bg: 'bg-primary-500/10' },
                { label: 'Synchronized', value: stats.completedSteps, color: 'text-green-500', bg: 'bg-green-500/10' },
                { label: 'Deployment', value: stats.daysLeft, color: 'text-accent-500', bg: 'bg-accent-500/10' },
                { label: 'Velocity', value: '45m', color: 'text-purple-500', bg: 'bg-purple-500/10' }
              ].map((stat, i) => (
                <div key={i} className="p-6 rounded-[10px] bg-white/50 dark:bg-white/5 border border-white/10 shadow-inner group/stat hover:border-primary-500/20 transition-all duration-500">
                  <div className="text-4xl font-black text-surface-900 dark:text-white tracking-tighter mb-2">{stat.value}</div>
                  <div className="text-[9px] font-black text-surface-400 uppercase tracking-[0.2em] leading-none opacity-60 group-hover/stat:opacity-100 transition-opacity">{stat.label}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Intensity Session CTA */}
        <div className="lg:col-span-4 h-full">
          <motion.div
            whileHover={{ y: -10 }}
            onClick={() => navigate('/intensity')}
            className="h-full rounded-[10px] p-1.5 bg-gradient-to-br from-primary-600 via-primary-500 to-indigo-600 shadow-2xl shadow-primary-500/30 cursor-pointer group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
            <div className="h-full bg-surface-950/40 backdrop-blur-3xl rounded-[10px] p-12 flex flex-col justify-between text-white relative overflow-hidden">
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-[100px] opacity-40 group-hover:scale-125 transition-transform duration-1000" />

              <div className="relative space-y-8">
                <div className="w-20 h-20 rounded-[10px] bg-white/10 flex items-center justify-center backdrop-blur-2xl border border-white/20 group-hover:rotate-12 transition-transform duration-700">
                  <HiSparkles className="w-10 h-10 text-amber-300" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-5xl font-black tracking-tighter leading-[0.9] uppercase">High <br /> Intensity.</h2>
                  <Badge variant="primary" className="!bg-white/10 !text-white !border-white/20">Session Ready</Badge>
                </div>
                <p className="text-white/60 text-lg font-medium leading-relaxed max-w-xs">
                  Execute your daily intelligence protocol. High-density focus session initialized.
                </p>
              </div>

              <div className="relative mt-auto pt-16">
                <div className="flex items-center justify-between w-full bg-white text-primary-600 px-10 py-6 rounded-[10px] font-black text-lg shadow-2xl group-hover:bg-primary-50 transition-all duration-300 group-hover:scale-105">
                  <span>INITIATE SESSION</span>
                  <HiArrowRight className="w-8 h-8 font-black" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Deployment Modules Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Core Roadmap Matrix */}
        <div className="lg:col-span-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 px-4">
            <div className="space-y-1">
              <h2 className="text-4xl font-black tracking-tighter text-surface-900 dark:text-white uppercase leading-none">Strategy Matrix</h2>
              <p className="text-[10px] font-black text-surface-500 uppercase tracking-widest">Chronological Deployment Roadmap</p>
            </div>
            <Button
              variant="secondary"
              className="!px-8 !py-4 !rounded-[10px] flex items-center gap-3 !bg-white/5 shadow-xl hover:!bg-white/10"
              onClick={() => {
                const ics = generateICS(revisionPlan, planStartDate || new Date().toISOString());
                downloadICS(ics, 'my-study-blueprint.ics');
              }}
            >
              <HiOutlineCalendar className="w-5 h-5 text-primary-500" />
              <span className="text-[10px] font-black uppercase tracking-widest">Sync Intelligence</span>
            </Button>
          </div>

          <div className="space-y-10 relative pl-12 sm:pl-20 border-l border-white/5 ml-4 sm:ml-8">
            {revisionPlan.map((topic, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="relative"
              >
                {/* Tactical Marker */}
                <div className={`absolute -left-[5.5rem] sm:-left-[7.5rem] top-0 w-16 sm:w-20 h-16 sm:h-20 rounded-[10px] flex items-center justify-center z-20 shadow-2xl transition-all duration-700 border-4 sm:border-8 ${topic.completed
                  ? 'bg-green-500 border-green-500/20 text-white rotate-6 scale-105'
                  : 'bg-white dark:bg-surface-900 border-white/20 dark:border-white/5 text-primary-600 hover:scale-110 hover:-rotate-3'
                  }`}>
                  {topic.completed ? <HiCheckCircle className="w-10 h-10" /> : <span className="text-3xl font-black leading-none">{i + 1}</span>}
                </div>

                <Card className={`group relative !p-10 !rounded-[10px] !bg-white/60 dark:!bg-white/5 border-white/10 dark:border-white/5 hover:border-primary-500/20 shadow-xl transition-all duration-700 ${topic.completed ? 'opacity-40 grayscale select-none pointer-events-none' : ''}`}>
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10">
                    <div className="space-y-2">
                      <h3 className={`text-3xl font-black tracking-tight uppercase leading-none ${topic.completed ? 'text-surface-500' : 'text-surface-900 dark:text-white'}`}>
                        {topic.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                        <span className="text-[10px] font-black text-surface-400 uppercase tracking-[0.2em]">Phase 0{i + 1} Deployment</span>
                      </div>
                    </div>
                    <Badge variant={topic.completed ? 'surface' : 'primary'}>
                      D{i + 1} • {topic.duration_days}D WINDOW
                    </Badge>
                  </div>

                  <div className="text-xl text-surface-600 dark:text-surface-400 mb-12 leading-relaxed font-medium italic opacity-70 border-l-2 border-primary-500/10 pl-6">
                    <MarkdownRenderer content={topic.description} />
                  </div>

                  {topic.deliverables?.length > 0 && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                        <span className="text-[10px] font-black text-surface-400 uppercase tracking-[0.2em]">Required Procedural Output</span>
                      </div>
                      <div className="flex flex-wrap gap-4">
                        {topic.deliverables.map((d, di) => (
                          <div key={di} className="px-6 py-3 bg-white/40 dark:bg-white/5 text-surface-700 dark:text-surface-300 rounded-[10px] text-xs font-black uppercase tracking-tight border border-white/50 dark:border-white/5 group-hover:border-primary-500/30 transition-all">
                            {d}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Intelligence Sidebar */}
        <div className="lg:col-span-4 space-y-12">
          <motion.div variants={itemVariants}>
            <Card className="!p-12 !rounded-[10px] !bg-primary-500/5 border-primary-500/20 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <HiOutlineBookOpen className="w-16 h-16 text-primary-500" />
              </div>
              <h3 className="text-3xl font-black text-surface-900 dark:text-white mb-10 tracking-tighter uppercase leading-none">Intelligence <br /> Sources</h3>
              <div className="space-y-6">
                {resources?.map((res, i) => (
                  <div key={i} className="group p-8 rounded-[10px] bg-white/80 dark:bg-surface-950/60 border border-white/50 dark:border-white/5 hover:border-primary-500/30 transition-all duration-500 shadow-lg">
                    <div className="text-base font-bold text-surface-700 dark:text-white/80 leading-relaxed group-hover:text-primary-500 transition-colors">
                      <MarkdownRenderer content={res} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="!p-12 !rounded-[10px] !bg-accent-500/5 border-accent-500/20 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <span className="text-5xl">💡</span>
              </div>
              <h3 className="text-3xl font-black text-surface-900 dark:text-white mb-10 tracking-tighter uppercase leading-none">Strategic <br /> Guidelines</h3>
              <div className="space-y-8 text-xl font-medium text-surface-600 dark:text-surface-400 leading-relaxed italic opacity-80 pl-4">
                {studyTips?.map((tip, i) => (
                  <div key={i} className="relative pl-8">
                    <div className="absolute left-0 top-3 w-2 h-2 rounded-full bg-accent-500" />
                    <MarkdownRenderer content={tip} />
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default RevisionPlan;