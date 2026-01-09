import { useEffect, useState } from 'react';

const TodaysFocus = ({ currentTopic, onMarkDone }) => {
  const [isMarkedDone, setIsMarkedDone] = useState(false);
  const [checkedDeliverables, setCheckedDeliverables] = useState({});

  // Initialize completion state based on currentTopic.completed
  useEffect(() => {
    if (currentTopic?.completed) {
      setIsMarkedDone(true);
      // Mark all deliverables as checked if topic is completed
      if (currentTopic.deliverables) {
        const allChecked = {};
        currentTopic.deliverables.forEach((_, index) => {
          allChecked[index] = true;
        });
        setCheckedDeliverables(allChecked);
      }
    } else {
      setIsMarkedDone(false);
      setCheckedDeliverables({});
    }
  }, [currentTopic]);

  const handleDeliverableCheck = (index) => {
    // Don't allow changes if topic is already completed
    if (currentTopic?.completed) return;
    
    setCheckedDeliverables(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleMarkDone = () => {
    // Don't allow marking as done if already completed
    if (currentTopic?.completed) return;
    
    setIsMarkedDone(true);
    if (onMarkDone) {
      onMarkDone();
    }
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!currentTopic) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 text-center">
        <div className="text-6xl mb-4">📚</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-3">No Topic Assigned</h2>
        <p className="text-gray-600 mb-6">
          It looks like you haven't started your revision plan yet. Please check your study schedule.
        </p>
        <button
          onClick={() => window.history.back()}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
        >
          Go Back to Plan
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Today's Focus</h2>
            <p className="text-blue-100">{getCurrentDate()}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-3 leading-tight">{currentTopic.topic}</h3>
          {currentTopic.description && (
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <p className="text-gray-700 leading-relaxed">{currentTopic.description}</p>
            </div>
          )}
          
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">Duration:</span> {currentTopic.estimatedDuration}
            </div>
          </div>
        </div>

        {currentTopic.deliverables && currentTopic.deliverables.length > 0 && (
          <div className="mb-6">
            <h4 className="flex items-center gap-2 font-bold text-gray-800 mb-4">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Today's Goals
            </h4>
            <div className="grid gap-3">
              {currentTopic.deliverables.map((deliverable, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                  <button
                    onClick={() => handleDeliverableCheck(idx)}
                    disabled={currentTopic?.completed}
                    className={`min-w-4 min-h-4 rounded border-2 flex items-center justify-center mt-1 transition-colors ${
                      currentTopic?.completed 
                        ? 'border-green-400 bg-green-100 cursor-not-allowed' 
                        : 'border-green-300 hover:border-green-400'
                    }`}
                  >
                    {checkedDeliverables[idx] ? (
                      <svg className="w-2.5 h-2.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : null}
                  </button>
                  <span className={`leading-relaxed transition-colors ${
                    checkedDeliverables[idx] ? 'text-gray-500 line-through' : 'text-gray-700'
                  }`}>
                    {deliverable}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="text-center">
          <button
            onClick={handleMarkDone}
            disabled={isMarkedDone || currentTopic?.completed}
            className={`px-8 py-4 rounded-xl font-bold transition-all duration-200 text-lg shadow-lg transform hover:scale-105 active:scale-95 ${
              isMarkedDone || currentTopic?.completed
                ? 'bg-green-500 text-white cursor-not-allowed shadow-green-200'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-blue-200'
            }`}
          >
            {isMarkedDone || currentTopic?.completed ? (
              <span className="flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {currentTopic?.completed ? 'Already Completed!' : 'Completed!'}
              </span>
            ) : (
              'Mark as Complete'
            )}
          </button>
        </div>

        {(isMarkedDone || currentTopic?.completed) && (
          <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl text-center">
            <div className="text-4xl mb-2">🎉</div>
            <p className="text-green-800 font-bold text-lg mb-1">Excellent Work!</p>
            <p className="text-green-700">
              {currentTopic?.completed 
                ? "This study session was completed earlier." 
                : "You've successfully completed today's study session."
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodaysFocus;