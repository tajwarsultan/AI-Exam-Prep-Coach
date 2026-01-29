import { useEffect, useState, useMemo } from 'react';
import { HiOutlineCheckCircle, HiOutlineClock, HiOutlineBookOpen, HiOutlineSparkles, HiCheck } from 'react-icons/hi';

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
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-surface-100 dark:bg-surface-800 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <HiOutlineBookOpen className="w-10 h-10 text-surface-400" />
        </div>
        <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">Rest Day or No Topic</h2>
        <p className="text-surface-600 dark:text-surface-400 max-w-sm mx-auto">
          Seems like there isn't a specific topic scheduled for today. Take some time to review previous lessons!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Topic Header Area */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
        <div className="space-y-6 flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-bold uppercase tracking-widest">
            <HiOutlineSparkles className="animate-pulse" />
            <span>Active Goal</span>
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-surface-900 dark:text-white leading-tight">
              {currentTopic.topic}
            </h2>
            <p className="text-lg text-surface-600 dark:text-surface-400 leading-relaxed max-w-2xl italic">
              "{currentTopic.description}"
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <div className="flex items-center gap-2 text-surface-500 dark:text-surface-400 text-sm font-medium">
              <HiOutlineClock className="text-primary-500 w-5 h-5" />
              <span>Est. {currentTopic.estimatedDuration}</span>
            </div>
            <div className="flex items-center gap-2 text-surface-500 dark:text-surface-400 text-sm font-medium">
              <HiOutlineCheckCircle className="text-green-500 w-5 h-5" />
              <span>{currentTopic.deliverables?.length || 0} Goals to hit</span>
            </div>
            <div className="flex items-center gap-2 text-surface-500 dark:text-surface-400 text-sm font-medium">
              <span className="text-accent-500">📅</span>
              <span>{getCurrentDate()}</span>
            </div>
          </div>
        </div>

        {/* Circular Progress (Desktop Only) */}
        <div className="hidden md:flex flex-col items-center gap-3 glass-card p-6 bg-surface-50/50 dark:bg-surface-800/30">
          <div className="relative w-24 h-24">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-surface-200 dark:text-surface-700" />
              <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-primary-500 transition-all duration-500" strokeDasharray={251.2} strokeDashoffset={251.2 - (251.2 * progress) / 100} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold text-surface-900 dark:text-white leading-none">{progress}%</span>
            </div>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-tighter text-surface-500">Session Goal</p>
        </div>
      </div>

      {/* Checklist Section */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-surface-900 dark:text-white px-2">Key Deliverables</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentTopic.deliverables?.map((deliverable, idx) => (
            <div
              key={idx}
              onClick={() => handleDeliverableCheck(idx)}
              className={`group flex items-start gap-4 p-5 rounded-2xl border transition-all cursor-pointer ${checkedDeliverables[idx]
                  ? 'bg-green-50/50 dark:bg-green-900/10 border-green-200 dark:border-green-800/50 opacity-100'
                  : 'bg-white dark:bg-surface-800 border-surface-200 dark:border-surface-700 hover:border-primary-500/30'
                }`}
            >
              <div className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center transition-all ${checkedDeliverables[idx]
                  ? 'bg-green-500 text-white'
                  : 'bg-surface-100 dark:bg-surface-700 text-transparent'
                }`}>
                <HiCheck className="w-4 h-4" />
              </div>
              <span className={`text-sm font-medium transition-all ${checkedDeliverables[idx]
                  ? 'text-surface-500 line-through'
                  : 'text-surface-700 dark:text-surface-300'
                }`}>
                {deliverable}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Completion Button */}
      <div className="pt-8 flex flex-col items-center gap-6">
        <button
          onClick={handleMarkDone}
          disabled={isMarkedDone || currentTopic?.completed}
          className={`btn-primary w-full sm:w-auto px-12 py-5 text-lg flex items-center justify-center gap-3 ${(isMarkedDone || currentTopic?.completed)
              ? 'bg-green-500 hover:bg-green-600 shadow-green-500/20'
              : ''
            }`}
        >
          {isMarkedDone || currentTopic?.completed ? (
            <>
              <HiOutlineCheckCircle className="w-6 h-6 animate-pulse" />
              Topic Mastered
            </>
          ) : (
            <>
              Complete This Session
              <HiOutlineCheckCircle className="w-6 h-6" />
            </>
          )}
        </button>

        {isMarkedDone && (
          <div className="animate-fadeIn text-center">
            <p className="text-green-600 dark:text-green-400 font-bold mb-1 italic">"Expertise is not a gift, it's a habit."</p>
            <p className="text-xs text-surface-500 uppercase tracking-widest font-bold">Session Successfully Recorded</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodaysFocus;