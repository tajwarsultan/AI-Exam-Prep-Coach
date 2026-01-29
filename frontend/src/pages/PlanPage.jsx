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
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full glass-card p-8 text-center">
          <ErrorMessage message={error} />
          <button
            onClick={() => navigate('/')}
            className="btn-primary mt-6 w-full"
          >
            Create New Plan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pb-20">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <RevisionPlan onNavigateToFocus={handleNavigateToFocus} />
      </div>
    </div>
  );
};

export default PlanPage;