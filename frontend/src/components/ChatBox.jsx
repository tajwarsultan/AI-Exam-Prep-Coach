import PropTypes from 'prop-types';
import { useCallback } from 'react';
import { useAppContext } from '../context/AppContext';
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
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        AI Topic Explanation
      </h3>
      
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {explanationButtons.map(({ type, label, description }) => (
          <button
            key={type}
            onClick={() => handleExplanation(type)}
            disabled={isLoading || !currentTopic}
            className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 
                     disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            title={description}
          >
            {label}
          </button>
        ))}
      </div>

      {currentTopic && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">Current Topic:</p>
          <p className="font-medium text-gray-800">{currentTopic}</p>
        </div>
      )}

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-8">
          <Loader size="lg" />
          <p className="mt-3 text-gray-600">Getting explanation...</p>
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
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-medium text-gray-800 mb-2">Explanation:</h4>
          <div className="prose prose-sm max-w-none">
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {explanation}
            </p>
          </div>
        </div>
      )}

      {!explanation && !isLoading && !error && (
        <div className="text-center py-8 text-gray-500">
          <p>Click one of the buttons above to get an AI explanation for the current topic.</p>
          {!currentTopic && (
            <p className="mt-2 text-sm">No topic is currently selected.</p>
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