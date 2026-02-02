import PropTypes from 'prop-types';
import { useCallback, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../hooks/useAppContext';
import { explainTopic } from '../utils/api';
import ErrorMessage from './ErrorMessage';
import Loader from './Loader';
import MarkdownRenderer from './MarkdownRenderer';
import { HiOutlineLightningBolt, HiOutlineBookOpen, HiOutlineLightBulb, HiOutlineQuestionMarkCircle, HiOutlineSparkles, HiChevronRight, HiRefresh, HiOutlineBadgeCheck, HiTerminal } from 'react-icons/hi';
import { Card, Button, Badge, GradientText } from './ui';

const ChatBox = ({ currentTopic }) => {
  const { state, actions } = useAppContext();
  const { isLoading, error, language } = state;
  const { setLoading, setError, clearError } = actions;
  const [explanation, setExplanation] = useState(null);

  useEffect(() => {
    setExplanation(null);
  }, [currentTopic]);

  const handleExplanation = useCallback(async (type) => {
    if (!currentTopic) {
      setError('No topic selected for explanation');
      return;
    }

    try {
      clearError();
      setLoading(true);
      const response = await explainTopic(currentTopic, 'student', type, language);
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
  }, [currentTopic, language, setLoading, setError, clearError]);

  const modes = [
    { type: 'concise', label: 'Flash Intel', icon: <HiOutlineLightningBolt />, color: 'text-primary-500', bg: 'bg-primary-500/10' },
    { type: 'detailed', label: 'Deep Context', icon: <HiOutlineBookOpen />, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { type: 'examples', label: 'Simulations', icon: <HiOutlineLightBulb />, color: 'text-accent-500', bg: 'bg-accent-500/10' },
    { type: 'practice', label: 'Audit Check', icon: <HiOutlineBadgeCheck />, color: 'text-green-500', bg: 'bg-green-500/10' },
  ];

  return (
    <Card className="!p-0 overflow-hidden !rounded-[10px] border border-white/10 shadow-2xl">
      {/* Interaction Header */}
      <div className="p-10 border-b border-white/5 bg-white/5 backdrop-blur-3xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              <Badge variant="primary">AI Intelligence Persistent</Badge>
            </div>
            <h3 className="text-3xl font-black text-surface-900 dark:text-white tracking-tighter uppercase">Subject <GradientText>Deconstruction</GradientText></h3>
            <p className="text-sm text-surface-500 dark:text-surface-400 font-medium">Extracting intelligence for <span className="text-primary-600 dark:text-primary-400 font-black">"{currentTopic}"</span></p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {modes.map((mode) => (
              <Button
                key={mode.type}
                variant="secondary"
                size="sm"
                onClick={() => handleExplanation(mode.type)}
                disabled={isLoading || !currentTopic}
                className="!rounded-[10px] border-transparent hover:border-primary-500/30 !px-4 !py-3"
              >
                <div className={`flex items-center gap-2 ${mode.color}`}>
                  {mode.icon}
                  <span className="text-[10px] font-black uppercase tracking-widest">{mode.label}</span>
                </div>
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-10 min-h-[400px] flex flex-col relative">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center py-20"
            >
              <Loader />
              <p className="mt-8 text-surface-500 font-black uppercase tracking-[0.3em] text-[10px] animate-pulse">Analyzing Concept Architecture...</p>
            </motion.div>
          ) : error ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col items-center justify-center py-10"
            >
              <ErrorMessage message={error} onDismiss={clearError} />
              <Button variant="ghost" onClick={() => handleExplanation('detailed')} className="mt-6">
                <HiRefresh className="mr-2" /> Retry Decryption
              </Button>
            </motion.div>
          ) : !explanation ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center py-20 text-center space-y-8"
            >
              <div className="w-24 h-24 bg-primary-500/10 rounded-[10px] flex items-center justify-center text-primary-500 relative">
                <HiTerminal className="w-10 h-10" />
                <div className="absolute -inset-4 border-2 border-primary-500/10 rounded-[10px] animate-ping opacity-20" />
              </div>
              <div className="space-y-3">
                <p className="text-2xl font-black text-surface-900 dark:text-white uppercase tracking-tighter">System Awaiting Command</p>
                <p className="text-surface-500 dark:text-surface-400 max-w-sm mx-auto text-sm font-medium leading-relaxed opacity-70">
                  Select a cognitive mode above to initialize topic analysis and intelligence extraction.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-16"
            >
              {/* Summary Section */}
              <div className="relative pl-12">
                <div className="absolute left-0 top-2 bottom-2 w-1.5 bg-gradient-to-b from-primary-600 to-primary-400 rounded-full shadow-[0_0_15px_rgba(139,92,246,0.3)]" />
                <div className="flex items-center gap-3 mb-6">
                  <HiOutlineSparkles className="text-primary-500 w-6 h-6" />
                  <h4 className="text-2xl font-black text-surface-900 dark:text-white tracking-tighter uppercase">Intelligence Brief</h4>
                </div>
                <div className="text-xl text-surface-700 dark:text-surface-300 leading-relaxed font-medium">
                  <MarkdownRenderer content={explanation.summary} />
                </div>
              </div>

              {/* Concepts and Examples Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {explanation.key_concepts?.length > 0 && (
                  <div className="space-y-8">
                    <div className="flex items-center gap-3">
                      <HiOutlineLightningBolt className="text-accent-500 w-5 h-5" />
                      <h5 className="font-black text-surface-900 dark:text-white uppercase tracking-widest text-xs">Structural Nodes</h5>
                    </div>
                    <div className="space-y-4">
                      {explanation.key_concepts.map((concept, i) => (
                        <div key={i} className="p-6 rounded-[10px] bg-surface-50 dark:bg-white/5 border border-white/10 flex items-start gap-4 transition-all hover:border-accent-500/20 group">
                          <span className="text-accent-500 font-black text-lg opacity-40 group-hover:opacity-100 transition-opacity">#0{i + 1}</span>
                          <div className="text-base font-medium text-surface-700 dark:text-surface-300">
                            <MarkdownRenderer content={concept} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {explanation.examples?.length > 0 && (
                  <div className="space-y-8">
                    <div className="flex items-center gap-3">
                      <HiOutlineLightBulb className="text-primary-500 w-5 h-5" />
                      <h5 className="font-black text-surface-900 dark:text-white uppercase tracking-widest text-xs">Tactical Applications</h5>
                    </div>
                    <div className="space-y-4">
                      {explanation.examples.map((example, i) => (
                        <div key={i} className="p-6 rounded-[10px] bg-primary-500/5 dark:bg-primary-900/10 border border-primary-500/10 flex items-start gap-4 transition-all hover:border-primary-500/30 group">
                          <HiChevronRight className="text-primary-500 mt-1 w-5 h-5 flex-shrink-0" />
                          <div className="text-base font-medium text-surface-700 dark:text-surface-300">
                            <MarkdownRenderer content={example} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Quiz Section - Reimagined */}
              {explanation.quiz?.length > 0 && (
                <Card className="!bg-surface-950 !rounded-[10px] !p-12 text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-primary-500/10 rounded-full blur-[100px] -mr-40 -mt-40 group-hover:bg-primary-500/20 transition-all duration-700" />
                  <div className="relative space-y-10">
                    <div className="flex items-center justify-between">
                      <h4 className="text-3xl font-black tracking-tighter uppercase flex items-center gap-3">
                        <HiOutlineQuestionMarkCircle className="text-primary-400 w-8 h-8" />
                        Cognitive Validation
                      </h4>
                      <Badge variant="primary">AI Logic Check</Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {explanation.quiz.map((item, i) => (
                        <div key={i} className="bg-white/5 backdrop-blur-md rounded-[10px] p-8 border border-white/10 space-y-6 hover:bg-white/10 transition-all">
                          <p className="text-lg font-black text-primary-200 leading-tight tracking-tight uppercase">Q: {item.question}</p>
                          <div className="pt-6 border-t border-white/10">
                            <div className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-4">Verification Solution</div>
                            <div className="text-sm text-surface-300 font-medium leading-relaxed opacity-80 italic">
                              <MarkdownRenderer content={item.answer} />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              )}

              {/* Techniques - Professional Tags */}
              {explanation.techniques?.length > 0 && (
                <div className="flex flex-wrap items-center gap-6 p-8 rounded-[10px] bg-surface-50 dark:bg-white/5 border border-white/10">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-500">Mastery Protocols:</span>
                  <div className="flex flex-wrap gap-3">
                    {explanation.techniques.map((t, i) => (
                      <Badge key={i} variant="surface">{t}</Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row justify-end gap-4 pt-10 border-t border-white/5">
                <Button variant="ghost" onClick={() => setExplanation(null)}>
                  Reset Matrix
                </Button>
                <Button variant="secondary" onClick={() => handleExplanation('detailed')}>
                  <HiRefresh className="mr-2" /> Re-Draft Intel
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
};

ChatBox.propTypes = {
  currentTopic: PropTypes.string,
};

export default ChatBox;