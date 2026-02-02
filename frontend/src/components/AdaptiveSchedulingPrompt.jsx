import PropTypes from 'prop-types';
import { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { getAdaptiveSchedulingMessage } from '../utils/adaptiveScheduling';
import { generateAdaptivePlan } from '../utils/api';

const AdaptiveSchedulingPrompt = ({ onClose }) => {
  const { state, actions } = useAppContext();
  const { revisionPlan, planStartDate, examDate, language } = state;
  const { setLoading, setError, replaceWithAdaptivePlan, clearError } = actions;
  const [isGenerating, setIsGenerating] = useState(false);

  const adaptiveInfo = getAdaptiveSchedulingMessage(revisionPlan, planStartDate, examDate);

  const handleGenerateAdaptivePlan = async () => {
    try {
      clearError();
      setIsGenerating(true);
      setLoading(true);

      // Create completed topics map
      const completedTopics = {};
      revisionPlan.forEach((topic, index) => {
        completedTopics[index] = topic.completed || false;
      });

      const response = await generateAdaptivePlan(
        revisionPlan,
        completedTopics,
        adaptiveInfo.daysUntilExam,
        examDate,
        language
      );

      if (response.success) {
        replaceWithAdaptivePlan(
          response.data.plan,
          response.data.timeline,
          response.data.resources,
          response.data.study_tips
        );
        onClose();
      }
    } catch (error) {
      setError(error.message || 'Failed to generate adaptive plan');
    } finally {
      setIsGenerating(false);
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-[10px] shadow-2xl max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-orange-100 rounded-[10px] flex items-center justify-center">
            <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800">Schedule Adjustment Needed</h3>
            <p className="text-sm text-gray-600">Your study plan needs updating</p>
          </div>
        </div>

        {/* Progress Info */}
        <div className="bg-orange-50 rounded-[10px] p-4 mb-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Expected Progress:</span>
              <div className="font-semibold text-gray-800">{adaptiveInfo.expectedProgress} topics</div>
            </div>
            <div>
              <span className="text-gray-600">Actual Progress:</span>
              <div className="font-semibold text-gray-800">{adaptiveInfo.actualProgress} topics</div>
            </div>
            <div>
              <span className="text-gray-600">Days Remaining:</span>
              <div className="font-semibold text-gray-800">{adaptiveInfo.daysUntilExam} days</div>
            </div>
            <div>
              <span className="text-gray-600">Topics Left:</span>
              <div className="font-semibold text-gray-800">{adaptiveInfo.remainingTopics} topics</div>
            </div>
          </div>
        </div>

        {/* Message */}
        <p className="text-gray-700 mb-6 leading-relaxed">
          {adaptiveInfo.message}
        </p>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={isGenerating}
            className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-[10px] transition-colors disabled:opacity-50"
          >
            Keep Current Plan
          </button>
          <button
            onClick={handleGenerateAdaptivePlan}
            disabled={isGenerating}
            className="flex-1 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-[10px] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Adapting...
              </>
            ) : (
              'Create Adaptive Plan'
            )}
          </button>
        </div>

        {/* Info Note */}
        <p className="text-xs text-gray-500 mt-4 text-center">
          The adaptive plan will prioritize remaining topics based on importance and available time.
        </p>
      </div>
    </div>
  );
};

AdaptiveSchedulingPrompt.propTypes = {
  onClose: PropTypes.func.isRequired,
};

export default AdaptiveSchedulingPrompt;