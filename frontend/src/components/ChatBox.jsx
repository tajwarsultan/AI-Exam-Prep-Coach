import PropTypes from 'prop-types';
import { useCallback, useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { explainTopic } from '../utils/api';
import ErrorMessage from './ErrorMessage';
import Loader from './Loader';
import MarkdownRenderer from './MarkdownRenderer';
import { HiOutlineLightningBolt, HiOutlineBookOpen, HiOutlineLightBulb, HiOutlineQuestionMarkCircle, HiOutlineSparkles, HiChevronRight, HiRefresh } from 'react-icons/hi';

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
        setExplanation(null);
      }
    } catch (err) {
      setError(err.message || 'Failed to get explanation. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [currentTopic, setLoading, setError, clearError]);

  const modes = [
    { type: 'concise', label: 'Quick Dive', icon: <HiOutlineLightningBolt />, color: 'text-primary-500', bg: 'bg-primary-500/10' },
    { type: 'detailed', label: 'Deep Study', icon: <HiOutlineBookOpen />, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { type: 'examples', label: 'Real Cases', icon: <HiOutlineLightBulb />, color: 'text-accent-500', bg: 'bg-accent-500/10' },
  ];

  return (
    <div className="glass-card overflow-hidden">
      {/* Interaction Header */}
      <div className="p-6 sm:p-8 border-b border-surface-200 dark:border-surface-700 bg-surface-50/50 dark:bg-surface-800/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-surface-900 dark:text-white">Need a Hand?</h3>
            <p className="text-sm text-surface-500 dark:text-surface-400 font-medium">Choose an AI mode to explain <span className="text-primary-600 dark:text-primary-400">"{currentTopic}"</span></p>
          </div>

          <div className="flex items-center gap-3">
            {modes.map((mode) => (
              <button
                key={mode.type}
                onClick={() => handleExplanation(mode.type)}
                disabled={isLoading || !currentTopic}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all border ${mode.bg} ${mode.color} border-transparent hover:border-current disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {mode.icon}
                <span className="hidden sm:inline">{mode.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 min-h-[300px] flex flex-col">
        {isLoading && (
          <div className="flex-1 flex flex-col items-center justify-center py-20 animate-fadeIn">
            <Loader />
            <p className="mt-6 text-surface-500 font-bold uppercase tracking-widest text-xs animate-pulse">AI is processing concepts...</p>
          </div>
        )}

        {error && !isLoading && (
          <div className="flex-1 flex flex-col items-center justify-center py-10">
            <ErrorMessage message={error} onDismiss={clearError} />
            <button onClick={() => handleExplanation('detailed')} className="mt-4 flex items-center gap-2 text-primary-600 font-bold">
              <HiRefresh /> Retry Request
            </button>
          </div>
        )}

        {!explanation && !isLoading && !error && (
          <div className="flex-1 flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center text-3xl">
              🤖
            </div>
            <div className="space-y-2">
              <p className="text-lg font-bold text-surface-900 dark:text-white">Ready when you are!</p>
              <p className="text-surface-500 dark:text-surface-400 max-w-xs mx-auto text-sm">
                Get an instant, personalized explanation for this topic using sophisticated AI models.
              </p>
            </div>
          </div>
        )}

        {explanation && !isLoading && !error && (
          <div className="space-y-10 animate-fadeIn">
            {/* Summary Section */}
            <div className="relative group">
              <div className="absolute -left-4 top-0 bottom-0 w-1 bg-primary-500 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <h4 className="text-xl font-bold text-surface-900 dark:text-white mb-4 flex items-center gap-2">
                <HiOutlineSparkles className="text-primary-500" /> Executive Summary
              </h4>
              <div className="text-lg text-surface-700 dark:text-surface-300 leading-relaxed font-medium">
                <MarkdownRenderer content={explanation.summary} />
              </div>
            </div>

            {/* Concepts and Examples */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {explanation.key_concepts?.length > 0 && (
                <div className="space-y-4">
                  <h5 className="font-bold text-surface-900 dark:text-white flex items-center gap-2 uppercase tracking-tighter text-sm">
                    <HiOutlineLightningBolt className="text-accent-500" /> Core Concepts
                  </h5>
                  <div className="space-y-3">
                    {explanation.key_concepts.map((concept, i) => (
                      <div key={i} className="p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-100 dark:border-surface-700 flex items-start gap-3">
                        <span className="text-accent-500 font-bold">#</span>
                        <div className="text-sm font-medium text-surface-700 dark:text-surface-300">
                          <MarkdownRenderer content={concept} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {explanation.examples?.length > 0 && (
                <div className="space-y-4">
                  <h5 className="font-bold text-surface-900 dark:text-white flex items-center gap-2 uppercase tracking-tighter text-sm">
                    <HiOutlineLightBulb className="text-primary-500" /> Illustrative Examples
                  </h5>
                  <div className="space-y-3">
                    {explanation.examples.map((example, i) => (
                      <div key={i} className="p-4 rounded-xl bg-primary-50/30 dark:bg-primary-900/10 border border-primary-100 dark:border-primary-800/50 flex items-start gap-3">
                        <HiChevronRight className="text-primary-500 mt-0.5" />
                        <div className="text-sm font-medium text-surface-700 dark:text-surface-300">
                          <MarkdownRenderer content={example} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quiz Section */}
            {explanation.quiz?.length > 0 && (
              <div className="bg-gradient-to-br from-surface-900 to-surface-950 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xl font-bold flex items-center gap-2">
                      <HiOutlineQuestionMarkCircle className="text-primary-400" /> Knowledge Check
                    </h4>
                    <span className="px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold uppercase tracking-widest">Self Assessment</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {explanation.quiz.map((item, i) => (
                      <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 space-y-3">
                        <p className="font-bold text-primary-200 leading-tight">Q: {item.question}</p>
                        <div className="pt-3 border-t border-white/5">
                          <p className="text-xs font-bold text-surface-400 uppercase tracking-widest mb-1">Answer Preview</p>
                          <div className="text-sm text-surface-300">
                            <MarkdownRenderer content={item.answer} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Techniques */}
            {explanation.techniques?.length > 0 && (
              <div className="bg-accent-500/5 rounded-2xl p-6 border border-accent-500/10 flex flex-wrap items-center gap-4">
                <span className="text-xs font-bold uppercase tracking-widest text-accent-600 dark:text-accent-400">Mastery Techniques:</span>
                {explanation.techniques.map((t, i) => (
                  <span key={i} className="px-3 py-1 rounded-lg bg-white dark:bg-surface-800 text-xs font-bold text-surface-600 dark:text-surface-300 border border-surface-200 dark:border-surface-700">
                    {t}
                  </span>
                ))}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-6 border-t border-surface-200 dark:border-surface-700">
              <button
                onClick={() => setExplanation(null)}
                className="px-6 py-2.5 rounded-xl text-sm font-bold text-surface-500 hover:text-surface-900 transition-colors"
              >
                Clear Results
              </button>
              <button
                onClick={() => handleExplanation('detailed')}
                className="btn-primary py-2.5 text-sm"
              >
                Regenerate Explanation
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

ChatBox.propTypes = {
  currentTopic: PropTypes.string,
};

export default ChatBox;