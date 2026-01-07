
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatBox from '../components/ChatBox';
import TodaysFocus from '../components/TodaysFocus';
import { useAppContext } from '../hooks/useAppContext';
import { selectTopic } from '../utils/topicSelection';

const FocusPage = () => {
  const { state, actions } = useAppContext();
  const { revisionPlan, currentTopic } = state;
  const { setCurrentTopic } = actions;
  const navigate = useNavigate();

  useEffect(() => {
    if (!revisionPlan || revisionPlan.length === 0) {
      navigate('/', { replace: true });
      return;
    }

    const selectedTopic = selectTopic(revisionPlan);
    setCurrentTopic(selectedTopic);
  }, [revisionPlan, setCurrentTopic, navigate]);

  const handleMarkDone = () => {
    console.log('Topic marked as done:', currentTopic?.topic);
  };

  const handleNavigateBack = () => {
    navigate('/plan');
  };

  if (!revisionPlan || revisionPlan.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-4 sm:py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">No Revision Plan Found</h2>
            <p className="text-sm sm:text-base text-gray-600 mb-6">
              Please create a revision plan first to see today's focus.
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-4 sm:px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base touch-manipulation"
            >
              Create Revision Plan
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
        <div className="flex justify-between items-center">
          <button
            onClick={handleNavigateBack}
            className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2 text-sm sm:text-base touch-manipulation"
          >
            ← Back to Plan
          </button>
        </div>

        <TodaysFocus 
          currentTopic={currentTopic} 
          onMarkDone={handleMarkDone}
        />

        <ChatBox 
          currentTopic={currentTopic?.topic}
        />
      </div>
    </div>
  );
};

export default FocusPage;