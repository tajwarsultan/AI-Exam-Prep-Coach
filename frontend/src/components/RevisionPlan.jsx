import PropTypes from 'prop-types';
import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { shouldShowAdaptivePrompt } from '../utils/adaptiveScheduling';
import AdaptiveSchedulingPrompt from './AdaptiveSchedulingPrompt';
import MarkdownRenderer from './MarkdownRenderer';
import { HiOutlineCalendar, HiOutlineBookOpen, HiOutlineCollection, HiChevronRight, HiCheckCircle, HiOutlineClock } from 'react-icons/hi';

const RevisionPlan = ({ onNavigateToFocus }) => {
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
      <div className="max-w-4xl mx-auto py-20 px-4">
        <div className="glass-card p-12 text-center">
          <div className="w-20 h-20 bg-surface-100 dark:bg-surface-800 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-inner">
            <HiOutlineCollection className="w-10 h-10 text-surface-400" />
          </div>
          <h2 className="text-3xl font-bold text-surface-900 dark:text-white mb-4">No Active Study Plan</h2>
          <p className="text-surface-600 dark:text-surface-400 mb-10 max-w-md mx-auto leading-relaxed">
            Your journey to academic success starts with a plan. Let's create one tailored to your syllabus.
          </p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Create Study Plan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-slow-fade">
      {showAdaptivePrompt && <AdaptiveSchedulingPrompt onClose={() => setShowAdaptivePrompt(false)} />}

      {/* Hero Stats Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-8 glass-card p-8 sm:p-10 overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full -mr-32 -mt-32 blur-[80px] group-hover:bg-primary-500/20 transition-colors duration-500"></div>

          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-bold tracking-widest uppercase">
                  ACTIVE STUDY PLAN
                </span>
                {isAdaptiveMode && (
                  <span className="px-3 py-1 rounded-full bg-accent-100 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400 text-xs font-bold tracking-widest uppercase">
                    ADAPTIVE
                  </span>
                )}
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-surface-900 dark:text-white">
                Preparing for <span className="text-gradient">Your Exam</span>
              </h1>
              <p className="text-surface-600 dark:text-surface-400 max-w-xl text-lg">
                {isAdaptiveMode
                  ? "Adaptive scheduling is active. Your plan is optimized daily based on your completion speed."
                  : "Sticking to your plan increases your retention rate by up to 60%. You're doing great!"}
              </p>
            </div>

            <div className="flex flex-col items-center justify-center p-6 rounded-3xl bg-surface-50 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700 shadow-inner min-w-[180px]">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-surface-200 dark:text-surface-700" />
                  <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-primary-500 transition-all duration-1000 ease-out" strokeDasharray={251.2} strokeDashoffset={251.2 - (251.2 * stats.percent) / 100} />
                </svg>
                <span className="absolute text-2xl font-bold text-surface-900 dark:text-white">{stats.percent}%</span>
              </div>
              <span className="mt-2 text-xs font-bold text-surface-500 dark:text-surface-400 uppercase tracking-tighter">Completion</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="p-4 rounded-2xl bg-white/50 dark:bg-surface-900/50 border border-white dark:border-surface-800 shadow-sm">
              <HiOutlineBookOpen className="w-6 h-6 text-primary-500 mb-2" />
              <div className="text-2xl font-bold text-surface-900 dark:text-white">{stats.totalSteps}</div>
              <div className="text-xs text-surface-500 dark:text-surface-400 font-medium">Topics Total</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/50 dark:bg-surface-900/50 border border-white dark:border-surface-800 shadow-sm">
              <HiCheckCircle className="w-6 h-6 text-green-500 mb-2" />
              <div className="text-2xl font-bold text-surface-900 dark:text-white">{stats.completedSteps}</div>
              <div className="text-xs text-surface-500 dark:text-surface-400 font-medium">Finished</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/50 dark:bg-surface-900/50 border border-white dark:border-surface-800 shadow-sm">
              <HiOutlineCalendar className="w-6 h-6 text-accent-500 mb-2" />
              <div className="text-2xl font-bold text-surface-900 dark:text-white">{stats.daysLeft}</div>
              <div className="text-xs text-surface-500 dark:text-surface-400 font-medium">Days To Go</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/50 dark:bg-surface-900/50 border border-white dark:border-surface-800 shadow-sm">
              <HiOutlineClock className="w-6 h-6 text-purple-500 mb-2" />
              <div className="text-2xl font-bold text-surface-900 dark:text-white">~45m</div>
              <div className="text-xs text-surface-500 dark:text-surface-400 font-medium">Avg/Session</div>
            </div>
          </div>
        </div>

        {/* Today's Focus CTA */}
        <div className="lg:col-span-4 glass-card bg-gradient-to-br from-primary-600 to-primary-800 p-8 flex flex-col justify-between text-white shadow-xl shadow-primary-500/20 group cursor-pointer" onClick={() => navigate('/focus')}>
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform duration-300">
              <HiOutlineCalendar className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold">Ready for Today's Focus?</h2>
            <p className="text-primary-100 opacity-80 leading-relaxed">
              Unlock your personalized study session for today and stay ahead of the schedule.
            </p>
          </div>
          <button className="flex items-center justify-between w-full mt-8 bg-white text-primary-600 px-6 py-4 rounded-2xl font-bold shadow-lg group-hover:shadow-white/20 transition-all">
            Start Learning
            <HiChevronRight className="w-6 h-6 animate-float" />
          </button>
        </div>
      </section>

      {/* Main Content Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Revision Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          {resources?.length > 0 && (
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-6 flex items-center gap-2">
                <HiOutlineBookOpen className="text-primary-500" /> Essential Resources
              </h3>
              <ul className="space-y-4">
                {resources.map((res, i) => (
                  <li key={i} className="flex gap-3 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-100 dark:border-surface-700 hover:border-primary-500/30 transition-all">
                    <span className="text-primary-500 mt-1 flex-shrink-0">📚</span>
                    <div className="text-sm font-medium text-surface-700 dark:text-surface-300 leading-snug">
                      <MarkdownRenderer content={res} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {studyTips?.length > 0 && (
            <div className="glass-card p-8 bg-accent-50/10 border-accent-500/10">
              <h3 className="text-xl font-bold text-surface-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="text-accent-500">💡</span> Study Master Tips
              </h3>
              <ul className="space-y-4">
                {studyTips.map((tip, i) => (
                  <li key={i} className="flex gap-3 p-3 text-sm text-surface-600 dark:text-surface-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-500 mt-2 flex-shrink-0"></div>
                    <MarkdownRenderer content={tip} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Roadmap Timeline */}
        <div className="lg:col-span-2">
          <div className="relative h-full">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-surface-900 dark:text-white">Study Roadmap</h2>
              <div className="h-0.5 bg-surface-200 dark:bg-surface-700 flex-1 ml-6 hidden sm:block"></div>
            </div>

            <div className="space-y-12 relative before:absolute before:left-6 before:top-2 before:bottom-0 before:w-1 before:bg-gradient-to-b before:from-primary-500 before:via-accent-500 before:to-primary-500 before:opacity-10">
              {revisionPlan.map((topic, i) => (
                <div key={i} className={`relative pl-16 animate-fadeIn`} style={{ animationDelay: `${i * 0.1}s` }}>
                  {/* Timeline Marker */}
                  <div className={`absolute left-0 top-0 w-12 h-12 rounded-2xl flex items-center justify-center z-10 shadow-lg transition-all duration-300 ${topic.completed
                    ? 'bg-green-500 text-white'
                    : 'bg-white dark:bg-surface-800 text-primary-600 border border-surface-200 dark:border-surface-700 scale-90 group-hover:scale-100'
                    }`}>
                    {topic.completed ? <HiCheckCircle className="w-7 h-7" /> : <span className="font-bold text-lg">{i + 1}</span>}
                  </div>

                  {/* Topic Content */}
                  <div className={`glass-card p-1 sm:p-2 group ${topic.completed ? 'opacity-70 dark:opacity-50' : ''}`}>
                    <div className="bg-white dark:bg-surface-900/40 rounded-[calc(1rem-2px)] p-6 sm:p-8">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                        <h3 className={`text-xl font-bold ${topic.completed ? 'text-surface-500 line-through' : 'text-surface-900 dark:text-white'}`}>
                          {topic.title}
                        </h3>
                        <span className="px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-bold uppercase tracking-wider whitespace-nowrap">
                          Day {i + 1} • {topic.duration_days} Days
                        </span>
                      </div>
                      <div className="text-surface-600 dark:text-surface-400 mb-6 leading-relaxed italic">
                        <MarkdownRenderer content={topic.description} />
                      </div>

                      {topic.deliverables?.length > 0 && (
                        <div className="space-y-3">
                          <span className="text-xs font-bold text-surface-400 dark:text-surface-500 uppercase tracking-tighter">Deliverables</span>
                          <div className="flex flex-wrap gap-2">
                            {topic.deliverables.map((d, di) => (
                              <span key={di} className="px-3 py-1.5 bg-surface-50 dark:bg-surface-800 text-surface-700 dark:text-surface-300 rounded-lg text-xs border border-surface-100 dark:border-surface-700 group-hover:border-primary-500/20 transition-colors">
                                {d}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Exam Day Final Section */}
            <div className="mt-16 pl-16 relative">
              <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-gradient-to-br from-accent-500 to-primary-600 flex items-center justify-center shadow-xl animate-pulse">
                <span className="text-white text-xl">🏆</span>
              </div>
              <div className="glass-card bg-gradient-to-r from-accent-600 to-accent-500 p-8 text-white">
                <h3 className="text-2xl font-bold mb-2">Exam Day Ready!</h3>
                <p className="opacity-90">After completing this plan, you'll be fully prepared for your success on {examDate}.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

RevisionPlan.propTypes = {
  onNavigateToFocus: PropTypes.func,
};

export default RevisionPlan;