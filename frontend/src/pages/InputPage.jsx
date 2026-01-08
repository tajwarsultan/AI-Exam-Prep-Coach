import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import SyllabusInput from '../components/SyllabusInput';
import { useAppContext } from '../hooks/useAppContext';
import { generatePlan } from '../utils/api';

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
      
      // Set original plan for adaptive scheduling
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 py-4 sm:py-8 px-4 sm:px-6 lg:px-8 relative">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-blue-300 to-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-10 animate-pulse"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-6 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-4">
            AI Study Planner
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Transform your study routine with AI-powered personalized revision schedules
          </p>
        </div>

        {error && (
          <div className="mb-6 sm:mb-8 animate-fadeIn">
            <ErrorMessage 
              message={error}
              type="error"
              onDismiss={handleErrorDismiss}
            />
          </div>
        )}

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 mb-8 sm:mb-12 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-1"></div>
          <SyllabusInput
            syllabus={syllabus}
            examDate={examDate}
            onSyllabusChange={handleSyllabusChange}
            onExamDateChange={handleExamDateChange}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
        </div>

        <div className="text-center">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-lg border border-white/20">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
              How it works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              <div className="flex flex-col items-center group">
                <div className="relative mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="font-bold text-white text-lg">1</span>
                  </div>
                  <div className="absolute -inset-2 bg-blue-500/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Input Details</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Enter your syllabus content and exam date</p>
              </div>
              <div className="flex flex-col items-center group">
                <div className="relative mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="font-bold text-white text-lg">2</span>
                  </div>
                  <div className="absolute -inset-2 bg-purple-500/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">AI Generation</h3>
                <p className="text-sm text-gray-600 leading-relaxed">AI creates your personalized study plan</p>
              </div>
              <div className="flex flex-col items-center group">
                <div className="relative mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="font-bold text-white text-lg">3</span>
                  </div>
                  <div className="absolute -inset-2 bg-green-500/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Study & Learn</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Follow your daily focus with AI explanations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputPage;