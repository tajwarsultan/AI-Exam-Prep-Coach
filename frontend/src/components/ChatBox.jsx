import PropTypes from 'prop-types';
import { useCallback } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { explainTopic } from '../utils/api';
import ErrorMessage from './ErrorMessage';
import Loader from './Loader';

const ChatBox = ({ currentTopic }) => {
  const { state, actions } = useAppContext();
  const { explanation, isLoading, error } = state;
  const { setExplanation, setLoading, setError, clearError } = actions;

  const handleExplanation = useCallback(async (type) => {
    if (!currentTopic) {
      setError('No topic selected for explanation');
      return;
    }

    try {
      clearError();
      setLoading(true);
      
      const response = await explainTopic(currentTopic, type);
      
      if (response.success && response.data?.explanation) {
        setExplanation(response.data.explanation);
      } else {
        setError('Failed to get explanation. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'Failed to get explanation. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [currentTopic, setExplanation, setLoading, setError, clearError]);

  const explanationButtons = [
    {
      type: 'explain',
      label: 'Explain',
      description: 'Get a detailed explanation'
    },
    {
      type: 'simple',
      label: 'Explain Simply',
      description: 'Get a simple explanation'
    },
    {
      type: 'example',
      label: 'Give Example',
      description: 'Get an example'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
      <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">
        AI Topic Explanation
      </h3>
      
      <div className="flex flex-col gap-2 sm:gap-3 mb-4 sm:mb-6">
        {explanationButtons.map(({ type, label, description }) => (
          <button
            key={type}
            onClick={() => handleExplanation(type)}
            disabled={isLoading || !currentTopic}
            className="w-full px-3 sm:px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 
                     disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                     touch-manipulation active:scale-95 text-sm sm:text-base"
            title={description}
          >
            {label}
          </button>
        ))}
      </div>

      {currentTopic && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs sm:text-sm text-gray-600">Current Topic:</p>
          <p className="font-medium text-gray-800 text-sm sm:text-base break-words">{currentTopic}</p>
        </div>
      )}

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-6 sm:py-8">
          <Loader size="lg" />
          <p className="mt-3 text-gray-600 text-sm sm:text-base">Getting explanation...</p>
        </div>
      )}

      {error && !isLoading && (
        <ErrorMessage 
          message={error} 
          type="error" 
          onDismiss={clearError}
          className="mb-4"
        />
      )}

      {explanation && !isLoading && !error && (
        <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
          <h4 className="font-medium text-gray-800 mb-2 text-sm sm:text-base">Explanation:</h4>
          <div className="prose prose-sm max-w-none">
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed text-sm sm:text-base">
              {explanation}
            </p>
          </div>
        </div>
      )}

      {!explanation && !isLoading && !error && (
        <div className="text-center py-6 sm:py-8 text-gray-500">
          <p className="text-sm sm:text-base">Click one of the buttons above to get an AI explanation for the current topic.</p>
          {!currentTopic && (
            <p className="mt-2 text-xs sm:text-sm">No topic is currently selected.</p>
          )}
        </div>
      )}
    </div>
  );
};

ChatBox.propTypes = {
  currentTopic: PropTypes.string,
};

ChatBox.defaultProps = {
  currentTopic: null,
};

export default ChatBox;