
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatBox from '../components/ChatBox';
import TodaysFocus from '../components/TodaysFocus';
import { useAppContext } from '../hooks/useAppContext';
import { selectTopic } from '../utils/topicSelection';

const FocusPage = () => {
  const { state, actions } = useAppContext();
  const { revisionPlan, currentTopic, planStartDate, examDate, isAdaptiveMode } = state;
  const { setCurrentTopic, updateRevisionPlanItem, setShowAdaptivePrompt } = actions;
  const navigate = useNavigate();

  useEffect(() => {
    if (!revisionPlan || revisionPlan.length === 0) {
      navigate('/', { replace: true });
      return;
    }

    const selectedTopic = selectTopic(revisionPlan, planStartDate);
    setCurrentTopic(selectedTopic);
  }, [revisionPlan, planStartDate, setCurrentTopic, navigate]);

  const handleMarkDone = () => {
    if (currentTopic) {
      // Find the index of the current topic in the revision plan
      const topicIndex = revisionPlan.findIndex(item => item.title === currentTopic.topic);
      
      if (topicIndex !== -1) {
        // Mark the topic as completed
        updateRevisionPlanItem(topicIndex, { completed: true });
        
        // Check if adaptive scheduling should be triggered
        setTimeout(() => {
          const updatedPlan = revisionPlan.map((item, i) => 
            i === topicIndex ? { ...item, completed: true } : item
          );
          
          if (planStartDate && examDate && !isAdaptiveMode) {
            const shouldShow = shouldShowAdaptivePrompt(updatedPlan, planStartDate, examDate);
            if (shouldShow) {
              setShowAdaptivePrompt(true);
            }
          }
          
          // Select the next topic
          const nextTopic = selectTopic(updatedPlan, planStartDate);
          setCurrentTopic(nextTopic);
        }, 100);
      }
      
      console.log('Topic marked as done:', currentTopic?.topic);
    }
  };

  const handleNavigateBack = () => {
    navigate('/plan');
  };

  if (!revisionPlan || revisionPlan.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 text-center">
            <div className="text-6xl mb-6">📋</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">No Revision Plan Found</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              You need to create a revision plan first before you can access today's focus. 
              Let's get you started on your study journey!
            </p>
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-8 
                       rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 
                       shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 text-lg"
            >
              Create Your Study Plan
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 py-6 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <button
            onClick={handleNavigateBack}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors 
                     bg-white px-4 py-2 rounded-lg shadow-sm hover:shadow-md border border-blue-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Plan
          </button>
          
          <div className="text-center sm:text-right">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Today's Study Session</h1>
            <p className="text-gray-600">Focus on what matters most for your exam success</p>
          </div>
        </div>

        {/* Main Content - Stack vertically on all screens */}
        <div className="space-y-8">
          {/* Today's Focus */}
          <div className="w-full">
            <TodaysFocus 
              currentTopic={currentTopic} 
              onMarkDone={handleMarkDone}
            />
          </div>

          {/* ChatBox - Full width */}
          <div className="w-full">
            <ChatBox 
              currentTopic={currentTopic?.topic}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FocusPage;