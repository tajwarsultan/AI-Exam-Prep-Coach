import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import SyllabusInput from '../components/SyllabusInput';
import { useAppContext } from '../context/AppContext';
import { generatePlan } from '../utils/api';

/**
 * InputPage - Main input page for syllabus and exam date
 * Handles form submission, API calls, loading states, and navigation
 */
const InputPage = () => {
  const navigate = useNavigate();
  const { state, actions } = useAppContext();
  const { syllabus, examDate, isLoading, error } = state;
  const { setSyllabus, setExamDate, setLoading, setError, setRevisionPlan, clearError } = actions;

  /**
   * Handle syllabus content changes
   * @param {string} value - New syllabus content
   */
  const handleSyllabusChange = useCallback((value) => {
    setSyllabus(value);
    // Clear any existing errors when user starts typing
    if (error) {
      clearError();
    }
  }, [setSyllabus, error, clearError]);

  /**
   * Handle exam date changes
   * @param {string} value - New exam date
   */
  const handleExamDateChange = useCallback((value) => {
    setExamDate(value);
    // Clear any existing errors when user changes date
    if (error) {
      clearError();
    }
  }, [setExamDate, error, clearError]);

  /**
   * Handle form submission - generate revision plan and navigate on success
   */
  const handleSubmit = useCallback(async () => {
    try {
      // Clear any existing errors
      clearError();
      
      // Set loading state
      setLoading(true);

      // Call API to generate plan
      const response = await generatePlan(syllabus, examDate);

      // Store the revision plan in global state
      setRevisionPlan(response.data.plan);

      // Navigate to plan page on success
      navigate('/plan');

    } catch (err) {
      // Handle API errors
      setError(err.message || 'Failed to generate revision plan. Please try again.');
    } finally {
      // Always clear loading state
      setLoading(false);
    }
  }, [syllabus, examDate, setLoading, setError, setRevisionPlan, clearError, navigate]);

  /**
   * Handle error dismissal
   */
  const handleErrorDismiss = useCallback(() => {
    clearError();
  }, [clearError]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            AI Study Planner
          </h1>
          <p className="text-lg text-gray-600">
            Create your personalized revision schedule with AI assistance
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6">
            <ErrorMessage 
              message={error}
              type="error"
              onDismiss={handleErrorDismiss}
            />
          </div>
        )}

        {/* Main Input Form */}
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

        {/* Instructions */}
        <div className="mt-8 text-center">
          <div className="bg-blue-50 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-blue-900 mb-3">
              How it works
            </h2>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-blue-800">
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