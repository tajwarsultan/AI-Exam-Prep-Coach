import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ErrorMessage from '../components/ErrorMessage';
import SyllabusInput from '../components/SyllabusInput';
import { useAppContext } from '../hooks/useAppContext';
import { generatePlan } from '../utils/api';
import { HiLightningBolt, HiAcademicCap, HiChartBar, HiSparkles, HiShieldCheck } from 'react-icons/hi';
import { Card, Button, GradientText, Badge } from '../components/ui';

const InputPage = () => {
  const navigate = useNavigate();
  const { state, actions } = useAppContext();
  const { syllabus, examDate, planStartDate, isLoading, error, language } = state;
  const { setSyllabus, setExamDate, setPlanStartDate, setLoading, setError, setRevisionPlan, setTimeline, setResources, setStudyTips, setOriginalPlan, clearError } = actions;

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

  const handlePlanStartDateChange = useCallback((value) => {
    setPlanStartDate(value);
    if (error) {
      clearError();
    }
  }, [setPlanStartDate, error, clearError]);

  const handleSubmit = useCallback(async () => {
    try {
      clearError();
      setLoading(true);

      const response = await generatePlan(syllabus, examDate, language, planStartDate);
      setRevisionPlan(response.data.plan);
      setTimeline(response.data.timeline);
      setResources(response.data.resources);
      setStudyTips(response.data.study_tips);

      setOriginalPlan(response.data.plan);
      navigate('/strategy');

    } catch (err) {
      setError(err.message || 'Failed to generate revision plan. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [syllabus, examDate, planStartDate, language, setLoading, setError, setRevisionPlan, setTimeline, setResources, setStudyTips, setOriginalPlan, clearError, navigate]);

  const handleErrorDismiss = useCallback(() => {
    clearError();
  }, [clearError]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="relative min-h-screen pb-32 pt-12 overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0], x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], rotate: [0, -120, 0], x: [0, -150, 0], y: [0, 100, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -left-1/4 w-[800px] h-[800px] bg-accent-500/5 rounded-full blur-[120px]"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Modern Hero Section */}
        <div className="text-center py-24 pb-16">
          <motion.div variants={itemVariants} className="flex justify-center mb-10">
            <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[10px] glass border-white/20 text-primary-600 dark:text-primary-400 text-[10px] font-black tracking-[0.3em] uppercase shadow-inner">
              <HiShieldCheck className="w-4 h-4" />
              <span>Next-Gen Academic Engine</span>
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-6xl sm:text-8xl font-black tracking-tight text-surface-900 dark:text-white mb-10 leading-[1] uppercase"
          >
            Study with <br />
            <GradientText>Unfair Precision.</GradientText>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-2xl text-surface-600 dark:text-surface-400 max-w-2xl mx-auto leading-relaxed font-medium opacity-80"
          >
            Deploy AI-crafted strategies to conquer your exams. High-density learning, zero-waste scheduling.
          </motion.p>
        </div>

        {error && (
          <motion.div variants={itemVariants} className="mb-12">
            <ErrorMessage message={error} type="error" onDismiss={handleErrorDismiss} />
          </motion.div>
        )}

        {/* Global Parameter Input */}
        <motion.div variants={itemVariants} className="max-w-4xl mx-auto mb-32 group">
          <div className="relative p-1 rounded-[10px] bg-gradient-to-br from-primary-500/10 via-primary-500/5 to-accent-500/10 group-hover:from-primary-500/30 group-hover:to-accent-500/30 transition-all duration-700 shadow-2xl">
            <Card className="!p-12 !rounded-[10px] !bg-white/80 dark:!bg-surface-950/80 backdrop-blur-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-primary-500/5 rounded-full -mr-40 -mt-40 blur-[100px]" />
              <SyllabusInput
                syllabus={syllabus}
                examDate={examDate}
                planStartDate={planStartDate}
                onSyllabusChange={handleSyllabusChange}
                onExamDateChange={handleExamDateChange}
                onPlanStartDateChange={handlePlanStartDateChange}
                onSubmit={handleSubmit}
                isLoading={isLoading}
              />
            </Card>
          </div>
        </motion.div>

        {/* Systems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              icon: HiAcademicCap,
              title: "Strategic Hub",
              desc: "Dynamic roadmap generation with adaptive density balancing.",
              color: "bg-blue-500/10",
              textColor: "text-blue-500",
              badge: "Strategy"
            },
            {
              icon: HiChartBar,
              title: "Performance Intel",
              desc: "Deep-tier analytics tracking mastery velocity and gaps.",
              color: "bg-purple-500/10",
              textColor: "text-purple-500",
              badge: "Intelligence"
            },
            {
              icon: HiSparkles,
              title: "Knowledge Audit",
              desc: "Simulated exam environments powered by adversarial AI.",
              color: "bg-amber-500/10",
              textColor: "text-amber-500",
              badge: "Validation"
            }
          ].map((feature, idx) => (
            <motion.div key={idx} variants={itemVariants} whileHover={{ y: -10 }} className="h-full">
              <Card className="!p-10 group relative h-full flex flex-col justify-between border-transparent hover:border-primary-500/20 transition-all duration-500">
                <div>
                  <div className="flex justify-between items-start mb-10">
                    <div className={`w-14 h-14 rounded-[10px] ${feature.color} flex items-center justify-center ${feature.textColor} shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                      <feature.icon className="w-7 h-7" />
                    </div>
                    <Badge variant="surface">{feature.badge}</Badge>
                  </div>
                  <h3 className="text-2xl font-black text-surface-900 dark:text-white mb-4 uppercase tracking-tighter">{feature.title}</h3>
                  <p className="text-surface-600 dark:text-surface-400 leading-relaxed font-medium opacity-70 group-hover:opacity-100 transition-opacity">{feature.desc}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default InputPage;