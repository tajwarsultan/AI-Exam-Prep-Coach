/**
 * RevisionPlan component - displays the AI-generated revision plan
 * Renders the revision plan as cards showing day number, topic name, and estimated duration
 * Provides navigation to Today's Focus page
 */
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const RevisionPlan = ({ onNavigateToFocus }) => {
  const { state } = useAppContext();
  const navigate = useNavigate();
  const { revisionPlan } = state;

  const handleNavigateToFocus = () => {
    if (onNavigateToFocus) {
      onNavigateToFocus();
    } else {
      navigate('/focus');
    }
  };

  // Handle empty plan state gracefully
  if (!revisionPlan || revisionPlan.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Revision Plan Available</h2>
          <p className="text-gray-600 mb-6">
            It looks like you haven't generated a revision plan yet. Please go back to create one.
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
          >
            Create Revision Plan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Revision Plan</h1>
        <p className="text-gray-600">
          Here's your personalized study schedule. Follow this plan to stay on track for your exam.
        </p>
      </div>

      {/* Revision Plan Cards */}
      <div className="space-y-4 mb-8">
        {revisionPlan.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              {/* Day and Topic Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-blue-100 text-blue-800 font-bold text-sm px-3 py-1 rounded-full">
                    Day {item.day}
                  </div>
                  {item.date && (
                    <div className="text-gray-500 text-sm">
                      {new Date(item.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {item.topic}
                </h3>
                <div className="flex items-center gap-2 text-gray-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm">{item.estimatedDuration}</span>
                </div>
              </div>

              {/* Progress Indicator (for visual appeal) */}
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation to Today's Focus */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Ready to Start Studying?</h3>
        <p className="text-gray-600 mb-4">
          Jump to today's focus to see what you should be studying right now.
        </p>
        <button
          onClick={handleNavigateToFocus}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
        >
          Go to Today's Focus
        </button>
      </div>
    </div>
  );
};

RevisionPlan.propTypes = {
  onNavigateToFocus: PropTypes.func,
};

export default RevisionPlan;