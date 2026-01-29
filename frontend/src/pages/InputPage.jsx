import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import SyllabusInput from '../components/SyllabusInput';
import { useAppContext } from '../hooks/useAppContext';
import { generatePlan } from '../utils/api';
import { HiLightningBolt, HiAcademicCap, HiChartBar } from 'react-icons/hi';

const InputPage = () => {
  const navigate = useNavigate();
  const { state, actions } = useAppContext();
  const { syllabus, examDate, isLoading, error } = state;
  const { setSyllabus, setExamDate, setLoading, setError, setRevisionPlan, setTimeline, setResources, setStudyTips, setOriginalPlan, clearError } = actions;

  const handleSyllabusChange = useCallback((value) => {
    setSyllabus(value);
    if (error) {
      clearError();
    }
  }, [setSyllabus, error, clearError]);

  const handleExamDateChange = useCallback((value) => {
    setExamDate(value);
    if (error) {
      clearError();
    }
  }, [setExamDate, error, clearError]);

  const handleSubmit = useCallback(async () => {
    try {
      clearError();
      setLoading(true);

      const response = await generatePlan(syllabus, examDate);
      setRevisionPlan(response.data.plan);
      setTimeline(response.data.timeline);
      setResources(response.data.resources);
      setStudyTips(response.data.study_tips);

      setOriginalPlan(response.data.plan);
      navigate('/plan');

    } catch (err) {
      setError(err.message || 'Failed to generate revision plan. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [syllabus, examDate, setLoading, setError, setRevisionPlan, setTimeline, setResources, setStudyTips, setOriginalPlan, clearError, navigate]);

  const handleErrorDismiss = useCallback(() => {
    clearError();
  }, [clearError]);

  return (
    <div className="relative min-h-screen pb-20">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center py-16 sm:py-24 animate-slow-fade">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 text-sm font-bold mb-8">
            <HiLightningBolt className="w-4 h-4" />
            <span>AI-POWERED LEARNING CO-PILOT</span>
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-surface-900 dark:text-surface-50 mb-8">
            Master Your Exams with <br />
            <span className="text-gradient">Personalized AI Coaching</span>
          </h1>
          <p className="text-lg sm:text-xl text-surface-600 dark:text-surface-400 max-w-3xl mx-auto leading-relaxed">
            Stop worrying about how to study. Our AI analyzes your syllabus and creates a day-by-day revision plan tailored to your exam date.
          </p>
        </div>

        {error && (
          <div className="mb-12 animate-fadeIn">
            <ErrorMessage
              message={error}
              type="error"
              onDismiss={handleErrorDismiss}
            />
          </div>
        )}

        {/* Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          <div className="lg:col-span-12">
            <div className="glass-card p-1 sm:p-2">
              <div className="bg-white dark:bg-surface-900 rounded-[calc(1rem-2px)] p-6 sm:p-10">
                <SyllabusInput
                  syllabus={syllabus}
                  examDate={examDate}
                  onSyllabusChange={handleSyllabusChange}
                  onExamDateChange={handleExamDateChange}
                  onSubmit={handleSubmit}
                  isLoading={isLoading}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            {
              icon: HiAcademicCap,
              title: "AI Explanations",
              desc: "Get complex topics simplified with context-aware AI Tutoring.",
              color: "bg-blue-500"
            },
            {
              icon: HiChartBar,
              title: "Focus Progress",
              desc: "Track your revision milestones with interactive checklists.",
              color: "bg-purple-500"
            },
            {
              icon: HiLightningBolt,
              title: "Adaptive Plans",
              desc: "Schedules that adjust to your pace and remaining time.",
              color: "bg-amber-500"
            }
          ].map((feature, idx) => (
            <div key={idx} className="glass-card p-8 group">
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-surface-900 dark:text-surface-50 mb-3">{feature.title}</h3>
              <p className="text-surface-600 dark:text-surface-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InputPage;