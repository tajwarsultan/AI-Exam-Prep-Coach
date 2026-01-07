/**
 * PlanPage - displays the revision plan page
 * Integrates RevisionPlan component and handles navigation to Today's Focus
 * Handles empty plan state gracefully with proper error handling
 */
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import RevisionPlan from '../components/RevisionPlan';
import { useAppContext } from '../context/AppContext';

const PlanPage = () => {
  const { state, actions } = useAppContext();
  const navigate = useNavigate();
  const { revisionPlan, isLoading, error } = state;

  // Handle navigation to Today's Focus
  const handleNavigateToFocus = () => {
    navigate('/focus');
  };

  // Check if user has a revision plan, redirect to input if not
  useEffect(() => {
    // Only redirect if we're not loading and there's no plan and no error
    if (!isLoading && (!revisionPlan || revisionPlan.length === 0) && !error) {
      // Clear any existing error state
      actions.clearError();
      // Set a helpful message for the user
      actions.setError('No revision plan found. Please create one first.');
      // Redirect to input page after a short delay to show the message
      const timer = setTimeout(() => {
        navigate('/');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [revisionPlan, isLoading, error, navigate, actions]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <ErrorMessage message={error} />
          <div className="mt-4 text-center">
            <button
              onClick={() => navigate('/')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
            >
              Go to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8">
        <RevisionPlan onNavigateToFocus={handleNavigateToFocus} />
      </div>
    </div>
  );
};

export default PlanPage;