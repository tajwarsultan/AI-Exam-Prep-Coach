import PropTypes from 'prop-types';
import { useCallback, useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { explainTopic } from '../utils/api';
import ErrorMessage from './ErrorMessage';
import Loader from './Loader';

const ChatBox = ({ currentTopic }) => {
  const { state, actions } = useAppContext();
  const { isLoading, error } = state;
  const { setLoading, setError, clearError } = actions;
  const [explanation, setExplanation] = useState(null);

  const handleExplanation = useCallback(async (type) => {
    if (!currentTopic) {
      setError('No topic selected for explanation');
      return;
    }

    try {
      clearError();
      setLoading(true);
      
      const response = await explainTopic(currentTopic, 'student', type);
      
      if (response.success && response.data) {
        setExplanation(response.data);
      } else {
        setError('Failed to get explanation. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'Failed to get explanation. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [currentTopic, setLoading, setError, clearError]);

  const explanationButtons = [
    {
      type: 'concise',
      label: 'Quick Explanation',
      description: 'Get a concise overview',
      icon: '⚡'
    },
    {
      type: 'detailed',
      label: 'Detailed Explanation',
      description: 'Get an in-depth explanation',
      icon: '📚'
    },
    {
      type: 'examples',
      label: 'Show Examples',
      description: 'Get practical examples',
      icon: '💡'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">AI Topic Explanation</h3>
          <p className="text-sm text-gray-600">Get personalized explanations for your study topics</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {explanationButtons.map(({ type, label, description, icon }) => (
          <button
            key={type}
            onClick={() => handleExplanation(type)}
            disabled={isLoading || !currentTopic}
            className="group relative px-4 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 
                     border border-blue-200 rounded-lg transition-all duration-200
                     disabled:bg-gray-100 disabled:cursor-not-allowed disabled:border-gray-200
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                     hover:shadow-md active:scale-95"
            title={description}
          >
            <div className="text-center">
              <div className="text-2xl mb-2">{icon}</div>
              <div className="font-medium text-gray-800 text-sm">{label}</div>
              <div className="text-xs text-gray-600 mt-1">{description}</div>
            </div>
          </button>
        ))}
      </div>

      {currentTopic && (
        <div className="mb-6 p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm font-medium text-gray-700">Current Topic:</p>
          </div>
          <p className="font-semibold text-gray-800 break-words">{currentTopic}</p>
        </div>
      )}

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-12 bg-gray-50 rounded-lg">
          <Loader size="lg" />
          <p className="mt-4 text-gray-600 font-medium">Generating explanation...</p>
          <p className="text-sm text-gray-500 mt-1">This may take a few seconds</p>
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
        <div className="space-y-6">
          {/* Summary Section */}
          {explanation.summary && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-200">
              <h4 className="flex items-center gap-2 font-bold text-gray-800 mb-3">
                <span className="text-blue-600">📝</span>
                Summary
              </h4>
              <p className="text-gray-700 leading-relaxed">{explanation.summary}</p>
            </div>
          )}

          {/* Key Concepts and Examples Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Key Concepts Section */}
            {explanation.key_concepts && explanation.key_concepts.length > 0 && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-5 border border-green-200">
                <h4 className="flex items-center gap-2 font-bold text-gray-800 mb-3">
                  <span className="text-green-600">🔑</span>
                  Key Concepts
                </h4>
                <ul className="space-y-2">
                  {explanation.key_concepts.map((concept, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-green-500 mt-1">•</span>
                      <span className="text-gray-700">{concept}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Examples Section */}
            {explanation.examples && explanation.examples.length > 0 && (
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-5 border border-yellow-200">
                <h4 className="flex items-center gap-2 font-bold text-gray-800 mb-3">
                  <span className="text-yellow-600">💡</span>
                  Examples
                </h4>
                <ul className="space-y-3">
                  {explanation.examples.map((example, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-yellow-500 mt-1 font-bold">{index + 1}.</span>
                      <span className="text-gray-700">{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Study Techniques and Quiz Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Study Techniques Section */}
            {explanation.techniques && explanation.techniques.length > 0 && (
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-5 border border-purple-200">
                <h4 className="flex items-center gap-2 font-bold text-gray-800 mb-3">
                  <span className="text-purple-600">🎯</span>
                  Study Techniques
                </h4>
                <ul className="space-y-2">
                  {explanation.techniques.map((technique, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-purple-500 mt-1">✨</span>
                      <span className="text-gray-700">{technique}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quiz Section */}
            {explanation.quiz && explanation.quiz.length > 0 && (
              <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-5 border border-red-200">
                <h4 className="flex items-center gap-2 font-bold text-gray-800 mb-4">
                  <span className="text-red-600">🧠</span>
                  Quick Quiz
                </h4>
                <div className="space-y-4">
                  {explanation.quiz.map((item, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 border border-gray-200">
                      <p className="font-medium text-gray-800 mb-2">
                        <span className="text-red-500 font-bold">Q{index + 1}:</span> {item.question}
                      </p>
                      <p className="text-gray-700 text-sm">
                        <span className="font-medium text-green-600">Answer:</span> {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={() => setExplanation(null)}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm font-medium"
            >
              Clear Explanation
            </button>
            <button
              onClick={() => handleExplanation('detailed')}
              disabled={isLoading}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium disabled:bg-gray-400"
            >
              Get Another Explanation
            </button>
          </div>
        </div>
      )}

      {!explanation && !isLoading && !error && (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <div className="text-6xl mb-4">🤖</div>
          <p className="text-gray-600 font-medium mb-2">Ready to explain your topic!</p>
          <p className="text-sm text-gray-500">Click one of the buttons above to get started.</p>
          {!currentTopic && (
            <p className="mt-3 text-sm text-orange-600 bg-orange-50 rounded-lg p-3 inline-block">
              ⚠️ No topic is currently selected
            </p>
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