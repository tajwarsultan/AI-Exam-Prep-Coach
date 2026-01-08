import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import RevisionPlan from '../components/RevisionPlan';
import { useAppContext } from '../hooks/useAppContext';

const PlanPage = () => {
  const { state, actions } = useAppContext();
  const navigate = useNavigate();
  const { revisionPlan, isLoading, error } = state;

  const handleNavigateToFocus = () => {
    navigate('/focus');
  };

  useEffect(() => {
    if (!isLoading && (!revisionPlan || revisionPlan.length === 0) && !error) {
      actions.clearError();
      actions.setError('No revision plan found. Please create one first.');
      const timer = setTimeout(() => {
        navigate('/');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [revisionPlan, isLoading, error, navigate, actions]);

 
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <ErrorMessage message={error} />
          <div className="mt-4 text-center">
            <button
              onClick={() => navigate('/')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 sm:px-6 rounded-lg transition-colors duration-200 text-sm sm:text-base touch-manipulation"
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
      <div className="container mx-auto py-4 sm:py-8 px-4 sm:px-0">
        <RevisionPlan onNavigateToFocus={handleNavigateToFocus} />
      </div>
    </div>
  );
};

export default PlanPage;