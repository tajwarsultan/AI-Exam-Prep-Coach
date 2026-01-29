import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatBox from '../components/ChatBox';
import TodaysFocus from '../components/TodaysFocus';
import { useAppContext } from '../hooks/useAppContext';
import { selectTopic } from '../utils/topicSelection';
import { HiOutlineArrowLeft, HiOutlineLightningBolt, HiOutlineSparkles } from 'react-icons/hi';

const FocusPage = () => {
  const { state, actions } = useAppContext();
  const { revisionPlan, currentTopic, planStartDate, examDate, isAdaptiveMode } = state;
  const { setCurrentTopic, updateRevisionPlanItem, setShowAdaptivePrompt } = actions;
  const navigate = useNavigate();

  useEffect(() => {
    if (!revisionPlan || revisionPlan.length === 0) {
      navigate('/', { replace: true });
      return;
    }

    const selectedTopic = selectTopic(revisionPlan, planStartDate);
    setCurrentTopic(selectedTopic);
  }, [revisionPlan, planStartDate, setCurrentTopic, navigate]);

  const handleMarkDone = () => {
    if (currentTopic) {
      const topicIndex = revisionPlan.findIndex(item => item.title === currentTopic.topic);

      if (topicIndex !== -1) {
        updateRevisionPlanItem(topicIndex, { completed: true });

        setTimeout(() => {
          const updatedPlan = revisionPlan.map((item, i) =>
            i === topicIndex ? { ...item, completed: true } : item
          );

          const nextTopic = selectTopic(updatedPlan, planStartDate);
          setCurrentTopic(nextTopic);
        }, 100);
      }
    }
  };

  if (!revisionPlan || revisionPlan.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full glass-card p-12 text-center">
          <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl">📋</div>
          <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-4">No Study Plan Found</h2>
          <p className="text-surface-600 dark:text-surface-400 mb-8 leading-relaxed">
            You need an active revision plan to start your focus session.
          </p>
          <button onClick={() => navigate('/')} className="btn-primary w-full">
            Create Study Plan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pb-20">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[120px] animate-pulse-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-slow-fade">
        {/* Header Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <button
            onClick={() => navigate('/plan')}
            className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-400 font-bold hover:text-primary-600 dark:hover:text-primary-400 transition-all shadow-sm hover:shadow-md self-start"
          >
            <HiOutlineArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to Dashboard
          </button>

          <div className="text-right flex flex-col items-end">
            <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-bold tracking-widest text-xs uppercase mb-1">
              <HiOutlineSparkles />
              <span>Session Mode</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-surface-900 dark:text-white">
              Today's <span className="text-gradient">Revision Session</span>
            </h1>
          </div>
        </div>

        {/* Focus Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Content Area */}
          <div className="lg:col-span-12 space-y-8">
            <div className="glass-card overflow-hidden">
              <div className="p-1 sm:p-2">
                <div className="bg-white dark:bg-surface-900/40 rounded-[calc(1rem-2px)] p-6 sm:p-10">
                  <TodaysFocus
                    currentTopic={currentTopic}
                    onMarkDone={handleMarkDone}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3 px-2">
                <div className="p-2 rounded-lg bg-accent-500/10 text-accent-500">
                  <HiOutlineLightningBolt className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-surface-900 dark:text-white leading-tight">AI Study Buddy</h2>
                  <p className="text-xs text-surface-500 dark:text-surface-400 uppercase tracking-widest font-bold">Interactive Learning</p>
                </div>
              </div>
              <ChatBox currentTopic={currentTopic?.topic} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FocusPage;