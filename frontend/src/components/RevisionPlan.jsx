import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { shouldShowAdaptivePrompt } from '../utils/adaptiveScheduling';

const RevisionPlan = ({ onNavigateToFocus }) => {
  const { state, actions } = useAppContext();
  const navigate = useNavigate();
  const { revisionPlan, timeline, resources, studyTips, planStartDate, examDate, isAdaptiveMode, showAdaptivePrompt } = state;
  const { setShowAdaptivePrompt } = actions;

  // Check if adaptive scheduling should be shown
  useEffect(() => {
    if (planStartDate && examDate && revisionPlan.length > 0 && !isAdaptiveMode) {
      const shouldShow = shouldShowAdaptivePrompt(revisionPlan, planStartDate, examDate);
      if (shouldShow && !showAdaptivePrompt) {
        setShowAdaptivePrompt(true);
      }
    }
  }, [revisionPlan, planStartDate, examDate, isAdaptiveMode, showAdaptivePrompt, setShowAdaptivePrompt]);

  const handleNavigateToFocus = () => {
    if (onNavigateToFocus) {
      onNavigateToFocus();
    } else {
      navigate('/focus');
    }
  };

  if (!revisionPlan || revisionPlan.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">No Revision Plan Available</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-6">
            It looks like you haven't generated a revision plan yet. Please go back to create one.
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 sm:px-6 rounded-lg transition-colors duration-200 text-sm sm:text-base touch-manipulation"
          >
            Create Revision Plan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      {/* Adaptive Scheduling Prompt */}
      {showAdaptivePrompt && (
        <AdaptiveSchedulingPrompt 
          onClose={() => setShowAdaptivePrompt(false)}
        />
      )}

      <div className="mb-6 sm:mb-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex items-center justify-center gap-2 mb-3">
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
              Your Revision Plan
            </h1>
            {isAdaptiveMode && (
              <div className="bg-orange-100 text-orange-800 text-xs font-semibold px-2 py-1 rounded-full">
                ADAPTIVE
              </div>
            )}
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {isAdaptiveMode 
              ? "This adaptive plan has been optimized based on your current progress"
              : "Follow this personalized study schedule to ace your exam with confidence"
            }
          </p>
        </div>
        
        {timeline && (
          <div className="max-w-4xl mx-auto mb-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 bg-blue-500 rounded-md flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-blue-800">Study Timeline</h3>
              </div>
              

              {(() => {
               
                const phases = timeline.split('|').map(phase => phase.trim()).filter(Boolean);
                const hasStructuredPhases = phases.length > 1 && phases.some(phase => phase.includes(':'));
                
                if (hasStructuredPhases) {
                 
                  return (
                    <div className="flex flex-wrap gap-2">
                      {phases.map((phase, index) => {
                        const parts = phase.split(':');
                        const dateRange = parts[0]?.trim();
                        const topic = parts[1]?.trim();
                        
                        return (
                          <div key={index} className="inline-flex items-center gap-2 bg-white/70 rounded-md px-3 py-1.5 text-xs">
                            <span className="w-4 h-4 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">
                              {index + 1}
                            </span>
                            <div className="text-blue-700">
                              {dateRange && topic ? (
                                <>
                                  <span className="font-medium">{dateRange}</span>
                                  <span className="text-blue-600 ml-1">• {topic}</span>
                                </>
                              ) : (
                                <span>{phase}</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                } else {
                 
                  return (
                    <div className="text-sm text-blue-700 leading-relaxed bg-white/60 rounded-lg p-3">
                      {timeline}
                    </div>
                  );
                }
              })()}
            </div>
          </div>
        )}

        
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-center text-white shadow-xl mb-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-4xl mb-3">🚀</div>
            <h3 className="text-xl font-bold mb-2">Ready to Start Your Journey?</h3>
            <p className="text-blue-100 mb-4 text-base">
              Jump into today's focus and begin your path to exam success with AI-powered guidance
            </p>
            <button
              onClick={handleNavigateToFocus}
              className="bg-white text-blue-600 font-bold py-3 px-6 rounded-xl hover:bg-gray-100 
                       transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 
                       active:scale-95 text-base"
            >
              Start Today's Focus →
            </button>
          </div>
        </div>
      </div>

      {/* Study Steps */}
      <div className="space-y-4 sm:space-y-6 mb-8">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Study Steps</h2>
          <p className="text-gray-600">Complete each step in order for the best results</p>
        </div>
        
        {revisionPlan.map((item, index) => (
          <div
            key={index}
            className={`group bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden ${
              item.completed ? 'opacity-75 bg-gray-50' : ''
            }`}
          >
            <div className="p-6">
              <div className="flex items-start gap-4">
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 ${
                    item.completed 
                      ? 'bg-green-500' 
                      : 'bg-gradient-to-r from-blue-500 to-purple-500'
                  }`}>
                    {item.completed ? (
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="font-bold text-white text-lg">{index + 1}</span>
                    )}
                  </div>
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3">
                    <h3 className={`text-xl font-bold group-hover:text-blue-600 transition-colors ${
                      item.completed ? 'text-gray-600 line-through' : 'text-gray-800'
                    }`}>
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <div className={`font-semibold text-sm px-3 py-1 rounded-full ${
                        item.completed 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-purple-100 text-purple-800'
                      }`}>
                        {item.completed ? 'Completed' : `${item.duration_days} day${item.duration_days > 1 ? 's' : ''}`}
                      </div>
                    </div>
                  </div>
                  
                  <p className={`mb-4 leading-relaxed ${
                    item.completed ? 'text-gray-500' : 'text-gray-600'
                  }`}>
                    {item.description}
                  </p>
                  
                  {item.deliverables && item.deliverables.length > 0 && (
                    <div className={`rounded-lg p-4 ${
                      item.completed ? 'bg-gray-100' : 'bg-gray-50'
                    }`}>
                      <h4 className="flex items-center gap-2 font-semibold text-gray-700 mb-3">
                        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Deliverables
                      </h4>
                      <ul className="space-y-2">
                        {item.deliverables.map((deliverable, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className={`mt-1 text-sm ${
                              item.completed ? 'text-green-500' : 'text-green-500'
                            }`}>
                              ✓
                            </span>
                            <span className={`text-sm ${
                              item.completed ? 'text-gray-500 line-through' : 'text-gray-700'
                            }`}>
                              {deliverable}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                
                {/* Progress Indicator */}
                <div className="flex-shrink-0">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
                    item.completed 
                      ? 'border-green-400 bg-green-400' 
                      : 'border-gray-300 group-hover:border-blue-400'
                  }`}>
                    <div className={`w-3 h-3 rounded-full transition-colors ${
                      item.completed 
                        ? 'bg-white' 
                        : 'bg-gray-300 group-hover:bg-blue-400'
                    }`}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
       
        {resources && resources.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">Recommended Resources</h3>
            </div>
            <ul className="space-y-3">
              {resources.map((resource, index) => (
                <li key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                  <span className="text-green-500 mt-1 flex-shrink-0">📚</span>
                  <span className="text-gray-700 leading-relaxed">{resource}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Study Tips Section */}
        {studyTips && studyTips.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">Study Tips</h3>
            </div>
            <ul className="space-y-3">
              {studyTips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                  <span className="text-yellow-500 mt-1 flex-shrink-0">💡</span>
                  <span className="text-gray-700 leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

RevisionPlan.propTypes = {
  onNavigateToFocus: PropTypes.func,
};

export default RevisionPlan;