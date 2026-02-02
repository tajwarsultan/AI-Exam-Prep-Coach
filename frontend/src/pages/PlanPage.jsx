import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import RevisionPlan from '../components/RevisionPlan';
import { useAppContext } from '../hooks/useAppContext';
import { Button, Card, GradientText, Badge } from '../components/ui';
import { HiShieldCheck } from 'react-icons/hi';

const PlanPage = () => {
  const { state, actions } = useAppContext();
  const navigate = useNavigate();
  const { revisionPlan, isLoading, error } = state;

  useEffect(() => {
    if (!isLoading && (!revisionPlan || revisionPlan.length === 0) && !error) {
      actions.clearError();
      actions.setError('No active strategy found. Initializing redirection.');
      const timer = setTimeout(() => {
        navigate('/');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [revisionPlan, isLoading, error, navigate, actions]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-12 animate-fadeIn">
        <Loader />
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-primary-500 animate-ping" />
            <Badge variant="primary">Architecting Blueprint</Badge>
          </div>
          <h2 className="text-4xl font-black text-surface-900 dark:text-white uppercase tracking-tighter">Synchronizing Strategic Intelligence...</h2>
          <p className="text-surface-600 dark:text-surface-400 text-xl font-medium opacity-70">Our engine is drafting your high-performance academic trajectory.</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full !p-16 text-center space-y-10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-full -mr-32 -mt-32 blur-[80px]" />
          <div className="w-24 h-24 bg-red-500/10 rounded-[10px] flex items-center justify-center mx-auto shadow-inner text-red-500">
            <HiShieldCheck className="w-12 h-12" />
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-black text-surface-900 dark:text-white uppercase tracking-tighter leading-tight">System Interrupt</h2>
            <ErrorMessage message={error} />
          </div>
          <Button
            variant="secondary"
            onClick={() => navigate('/')}
            className="w-full !rounded-[10px]"
          >
            Return to Command Center
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pb-32 pt-20">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[900px] h-[900px] bg-primary-500/5 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 left-0 w-[900px] h-[900px] bg-accent-500/5 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <RevisionPlan />
      </div>
    </div>
  );
};

export default PlanPage;