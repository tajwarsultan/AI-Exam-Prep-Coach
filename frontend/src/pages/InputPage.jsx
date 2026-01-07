import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import SyllabusInput from '../components/SyllabusInput';
import { useAppContext } from '../context/AppContext';
import { generatePlan } from '../utils/api';

const InputPage = () => {
  const navigate = useNavigate();
  const { state, actions } = useAppContext();
  const { syllabus, examDate, isLoading, error } = state;
  const { setSyllabus, setExamDate, setLoading, setError, setRevisionPlan, clearError } = actions;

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
      navigate('/plan');

    } catch (err) {
      setError(err.message || 'Failed to generate revision plan. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [syllabus, examDate, setLoading, setError, setRevisionPlan, clearError, navigate]);

  const handleErrorDismiss = useCallback(() => {
    clearError();
  }, [clearError]);

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            AI Study Planner
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Create your personalized revision schedule with AI assistance
          </p>
        </div>

        {error && (
          <div className="mb-4 sm:mb-6">
            <ErrorMessage 
              message={error}
              type="error"
              onDismiss={handleErrorDismiss}
            />
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm">
          <SyllabusInput
            syllabus={syllabus}
            examDate={examDate}
            onSyllabusChange={handleSyllabusChange}
            onExamDateChange={handleExamDateChange}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
        </div>

        <div className="mt-6 sm:mt-8 text-center">
          <div className="bg-blue-50 rounded-lg p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-blue-900 mb-3">
              How it works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-blue-800">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center mb-2">
                  <span className="font-bold">1</span>
                </div>
                <p>Enter your syllabus content and exam date</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center mb-2">
                  <span className="font-bold">2</span>
                </div>
                <p>AI generates your personalized study plan</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center mb-2">
                  <span className="font-bold">3</span>
                </div>
                <p>Follow your daily focus and get AI explanations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputPage;