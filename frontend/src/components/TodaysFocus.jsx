import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCheckCircle, HiOutlineClock, HiOutlineBookOpen, HiOutlineSparkles, HiCheck } from 'react-icons/hi';
import { Button, Badge, Card, GradientText } from './ui';

const TodaysFocus = ({ currentTopic, onMarkDone }) => {
  const [isMarkedDone, setIsMarkedDone] = useState(false);
  const [checkedDeliverables, setCheckedDeliverables] = useState({});

  useEffect(() => {
    if (currentTopic?.completed) {
      setIsMarkedDone(true);
      if (currentTopic.deliverables) {
        const allChecked = {};
        currentTopic.deliverables.forEach((_, index) => {
          allChecked[index] = true;
        });
        setCheckedDeliverables(allChecked);
      }
    } else {
      setIsMarkedDone(false);
      setCheckedDeliverables({});
    }
  }, [currentTopic]);

  const progress = useMemo(() => {
    const total = currentTopic?.deliverables?.length || 0;
    if (total === 0) return 0;
    const checked = Object.values(checkedDeliverables).filter(Boolean).length;
    return Math.round((checked / total) * 100);
  }, [checkedDeliverables, currentTopic]);

  const handleDeliverableCheck = (index) => {
    if (currentTopic?.completed) return;
    setCheckedDeliverables(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleMarkDone = () => {
    if (currentTopic?.completed) return;
    setIsMarkedDone(true);
    if (onMarkDone) {
      onMarkDone();
    }
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!currentTopic) {
    return (
      <div className="text-center py-20">
        <div className="w-24 h-24 bg-surface-100 dark:bg-white/5 rounded-[10px] flex items-center justify-center mx-auto mb-8 shadow-inner">
          <HiOutlineBookOpen className="w-12 h-12 text-surface-400" />
        </div>
        <h2 className="text-3xl font-black text-surface-900 dark:text-white mb-3 uppercase tracking-tighter">System Idle</h2>
        <p className="text-surface-600 dark:text-surface-400 max-w-sm mx-auto font-medium opacity-70">
          No specific mission parameters for this time window. Conduct a status review of previous intelligence.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      {/* Topic Header Area */}
      <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-12">
        <div className="space-y-8 flex-1">
          <div className="flex items-center gap-3">
            <Badge variant="primary">Mission Active</Badge>
            <div className="flex items-center gap-2 text-surface-500 font-black text-[10px] uppercase tracking-widest">
              <HiOutlineClock className="w-4 h-4 text-primary-500" />
              <span>Est. {currentTopic.estimatedDuration}</span>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-black tracking-tight text-surface-900 dark:text-white leading-[1] uppercase max-w-4xl">
              {currentTopic.topic}
            </h2>
            <p className="text-xl text-surface-600 dark:text-surface-400 leading-relaxed max-w-2xl font-medium opacity-80 italic border-l-4 border-primary-500/20 pl-6">
              "{currentTopic.description}"
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-8 pt-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[10px] bg-green-500/10 flex items-center justify-center text-green-500 shadow-inner">
                <HiOutlineCheckCircle className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase text-surface-400 tracking-widest">Objectives</span>
                <span className="text-sm font-bold">{currentTopic.deliverables?.length || 0} Critical Milestones</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[10px] bg-accent-500/10 flex items-center justify-center text-accent-500 shadow-inner">
                <span className="text-xl">📅</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase text-surface-400 tracking-widest">Deployment Date</span>
                <span className="text-sm font-bold uppercase">{getCurrentDate()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Circular Progress */}
        <div className="hidden xl:flex flex-col items-center gap-4 p-10 rounded-[10px] glass bg-surface-50/50 dark:bg-white/5 border-white/20 dark:border-white/5 shadow-2xl">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-surface-200 dark:text-white/5" />
              <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-primary-500 transition-all duration-1000 ease-out" strokeDasharray={351.8} strokeDashoffset={351.8 - (351.8 * progress) / 100} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-surface-900 dark:text-white leading-none">{progress}%</span>
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-surface-400 mt-2">Mastery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Checklist Section */}
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
          <h3 className="text-lg font-black text-surface-900 dark:text-white uppercase tracking-widest">Procedural Milestones</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentTopic.deliverables?.map((deliverable, idx) => (
            <div
              key={idx}
              onClick={() => handleDeliverableCheck(idx)}
              className={`group flex items-center gap-6 p-8 rounded-[10px] border-2 transition-all duration-500 cursor-pointer relative overflow-hidden ${checkedDeliverables[idx]
                ? 'bg-green-500/5 dark:bg-green-500/10 border-green-500/30'
                : 'bg-white dark:bg-white/5 border-white/10 dark:border-white/5 hover:border-primary-500/20'
                }`}
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-[10px] flex items-center justify-center transition-all duration-500 shadow-inner ${checkedDeliverables[idx]
                ? 'bg-green-500 text-white rotate-12'
                : 'bg-surface-100 dark:bg-white/5 text-transparent'
                }`}>
                <HiCheck className="w-6 h-6" />
              </div>
              <span className={`text-base font-bold transition-all duration-500 ${checkedDeliverables[idx]
                ? 'text-surface-400 dark:text-white/30 line-through'
                : 'text-surface-700 dark:text-white'
                }`}>
                {deliverable}
              </span>

              {checkedDeliverables[idx] && (
                <div className="absolute top-0 right-0 p-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Completion Button */}
      <div className="pt-12 flex flex-col items-center gap-8 border-t border-white/5">
        <Button
          variant={isMarkedDone || currentTopic?.completed ? 'secondary' : 'primary'}
          onClick={handleMarkDone}
          disabled={isMarkedDone || currentTopic?.completed}
          size="lg"
          className={`!rounded-[10px] !px-20 !py-6 shadow-2xl relative overflow-hidden group ${isMarkedDone || currentTopic?.completed ? '!bg-green-500/20 !text-green-500 !border-green-500/20' : ''}`}
        >
          <div className="relative flex items-center justify-center gap-4">
            {isMarkedDone || currentTopic?.completed ? (
              <>
                <HiOutlineCheckCircle className="w-8 h-8" />
                <span className="text-xl font-black uppercase tracking-tighter">Topic Synchronized</span>
              </>
            ) : (
              <>
                <span className="text-xl font-black uppercase tracking-tighter">Finalize Intelligence Cycle</span>
                <HiOutlineCheckCircle className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </>
            )}
          </div>
        </Button>

        {isMarkedDone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-2"
          >
            <p className="text-green-500 font-black tracking-widest uppercase text-[10px]">Session Finalized Successfully</p>
            <p className="text-xl font-black text-surface-900 dark:text-white leading-tight uppercase tracking-widest opacity-40 italic">
              "Precision is the only metric that matters."
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default TodaysFocus;