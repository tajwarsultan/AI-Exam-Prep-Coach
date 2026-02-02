import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ChatBox from '../components/ChatBox';
import TodaysFocus from '../components/TodaysFocus';
import { useAppContext } from '../hooks/useAppContext';
import { selectTopic } from '../utils/topicSelection';
import { HiOutlineArrowLeft, HiOutlineLightningBolt, HiOutlineSparkles, HiShieldCheck, HiOutlineBadgeCheck } from 'react-icons/hi';
import { Button, Card, Badge, GradientText } from '../components/ui';

const FocusPage = () => {
  const { state, actions } = useAppContext();
  const { revisionPlan, currentTopic, planStartDate } = state;
  const { setCurrentTopic, updateRevisionPlanItem } = actions;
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
      }
    }
  };

  const isAllCompleted = revisionPlan?.every(topic => topic.completed);

  if (!revisionPlan || revisionPlan.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full !p-12 text-center space-y-8">
          <div className="w-20 h-20 bg-primary-500/10 rounded-[10px] flex items-center justify-center mx-auto text-primary-500">
            <HiShieldCheck className="w-10 h-10" />
          </div>
          <div className="space-y-3">
            <h2 className="text-3xl font-black text-surface-900 dark:text-white uppercase tracking-tighter">Plan Required</h2>
            <p className="text-surface-600 dark:text-surface-400 font-medium leading-relaxed">
              No active revision blueprint detected. Initialize strategy to begin intensity session.
            </p>
          </div>
          <Button onClick={() => navigate('/')} className="w-full !py-4">
            Create Strategy Hub
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pb-32">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Navigation Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-6">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate('/strategy')}
              className="!rounded-[10px] group border-transparent hover:border-white/10"
            >
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                <HiOutlineArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Strategy Hub
              </div>
            </Button>

            <div className="space-y-1">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
                <Badge variant="accent">High Intensity Session</Badge>
              </div>
              <h1 className="text-5xl font-black text-surface-900 dark:text-white tracking-tighter uppercase leading-none">
                Session <GradientText>Focus</GradientText>
              </h1>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-6 p-6 rounded-[10px] bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/5 shadow-xl">
            <div className="text-right">
              <div className="text-[10px] font-black text-surface-400 uppercase tracking-widest">System Status</div>
              <div className="text-sm font-bold text-green-500">OPTIMIZED PERFORMANCE</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="w-10 h-10 rounded-[10px] bg-primary-500/10 flex items-center justify-center text-primary-500">
              <HiOutlineLightningBolt className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="space-y-12">
          {isAllCompleted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-4xl mx-auto"
            >
              <Card className="!p-16 text-center space-y-10 !bg-green-500/5 border-green-500/20 relative overflow-hidden group !rounded-[10px]">
                <div className="absolute top-0 right-0 w-80 h-80 bg-green-500/5 rounded-full blur-[100px] -mr-40 -mt-40" />
                <div className="w-24 h-24 bg-green-500/10 rounded-[10px] flex items-center justify-center mx-auto shadow-inner text-green-500">
                  <HiOutlineBadgeCheck className="w-12 h-12" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-5xl font-black text-surface-900 dark:text-white uppercase tracking-tighter">Strategic Mission <GradientText>Accomplished</GradientText></h2>
                  <p className="text-surface-600 dark:text-surface-400 text-xl font-medium max-w-xl mx-auto opacity-70">
                    All intelligence modules have been successfully synchronized. Your knowledge architecture is now fully operational.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <Button variant="secondary" onClick={() => navigate('/strategy')} className="!px-10 !py-4">Review Roadmap</Button>
                  <Button onClick={() => navigate('/validation')} className="!px-10 !py-4 shadow-xl shadow-primary-500/20">
                    Initialize Full Validation
                  </Button>
                </div>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="!p-1 rounded-[10px] bg-gradient-to-br from-white/20 to-transparent shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <div className="p-2">
                  <Card className="!bg-white/90 dark:!bg-surface-950/70 backdrop-blur-3xl !rounded-[10px] !p-8 md:!p-16">
                    <TodaysFocus
                      currentTopic={currentTopic}
                      onMarkDone={handleMarkDone}
                    />
                  </Card>
                </div>
              </Card>
            </motion.div>
          )}

          {/* AI Intelligence Deck - Only show if not all completed or if user wants to review the last one */}
          {!isAllCompleted && (
            <div className="space-y-8">
              <div className="flex items-center justify-between px-4">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                  <h2 className="text-xl font-black text-surface-900 dark:text-white uppercase tracking-tighter">AI Sub-Processor</h2>
                </div>
                <Badge variant="surface">Contextual Engine v2</Badge>
              </div>
              <ChatBox currentTopic={currentTopic?.topic} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FocusPage;