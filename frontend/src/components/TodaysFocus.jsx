import { useState } from 'react';

const TodaysFocus = ({ currentTopic, onMarkDone }) => {
  const [isMarkedDone, setIsMarkedDone] = useState(false);

  const handleMarkDone = () => {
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
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 max-w-2xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Today's Focus</h2>
        <p className="text-sm sm:text-base text-gray-600">No topic assigned for today. Please check your revision plan.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 max-w-2xl mx-auto">
      <div className="mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Today's Focus</h2>
        <p className="text-sm sm:text-base text-gray-600">{getCurrentDate()}</p>
      </div>

      <div className="mb-4 sm:mb-6">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 leading-tight">{currentTopic.topic}</h3>
        <div className="space-y-1">
          <p className="text-sm sm:text-base text-gray-600">
            <span className="font-medium">Estimated Time:</span> {currentTopic.estimatedDuration}
          </p>
          {currentTopic.day && (
            <p className="text-sm sm:text-base text-gray-600">
              <span className="font-medium">Day:</span> {currentTopic.day}
            </p>
          )}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleMarkDone}
          disabled={isMarkedDone}
          className={`px-4 sm:px-6 py-3 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base touch-manipulation ${
            isMarkedDone
              ? 'bg-green-500 text-white cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 active:scale-95'
          }`}
        >
          {isMarkedDone ? '✓ Marked as Done' : 'Mark as Done'}
        </button>
      </div>

      {isMarkedDone && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 text-center font-medium text-sm sm:text-base">
            Great job! You've completed today's topic.
          </p>
        </div>
      )}
    </div>
  );
};

export default TodaysFocus;