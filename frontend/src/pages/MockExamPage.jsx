import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../hooks/useAppContext';
import { HiOutlineDocumentText, HiOutlineClock, HiOutlineChevronRight, HiOutlineChevronLeft, HiOutlineCheckCircle, HiOutlineRefresh, HiSparkles } from 'react-icons/hi';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import MarkdownRenderer from '../components/MarkdownRenderer';
import { generateMockExam } from '../utils/api';
import { Card, Button, Badge, GradientText, Select, TextArea } from '../components/ui';

const MockExamPage = () => {
    const { state } = useAppContext();
    const { syllabus, language } = state;

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [examData, setExamData] = useState(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState({});
    const [showResults, setShowResults] = useState(false);
    const [config, setConfig] = useState({
        difficulty: 'medium',
        count: 5,
        type: 'mcq'
    });

    const handleGenerateExam = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await generateMockExam(config, syllabus || '', language);
            const data = response;
            if (data.error) throw new Error(data.error);
            setExamData(data);
            setCurrentQuestionIndex(0);
            setUserAnswers({});
            setShowResults(false);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAnswerSelect = (questionId, answer) => {
        setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
    };

    const handleNext = () => {
        if (currentQuestionIndex < examData.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            setShowResults(true);
        }
    };

    const handlePrev = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
        }
    };

    const calculateScore = () => {
        let score = 0;
        examData.questions.forEach(q => {
            if (q.type === 'mcq' && userAnswers[q.id] === q.correct_answer) {
                score += q.points || 1;
            }
        });
        return score;
    };

    if (loading) return (
        <div className="min-h-screen flex flex-col items-center justify-center space-y-8">
            <Loader />
            <div className="text-center space-y-2">
                <h2 className="text-2xl font-black text-surface-900 dark:text-white">Assembling Intelligence Test...</h2>
                <p className="text-surface-500 font-medium">Calibrating difficulty and generating strategic questions.</p>
            </div>
        </div>
    );

    if (error) return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="max-w-md w-full p-12 text-center space-y-6">
                <ErrorMessage message={error} />
                <Button onClick={handleGenerateExam} className="w-full">Try Again</Button>
            </Card>
        </div>
    );

    if (!examData) {
        return (
            <div className="max-w-5xl mx-auto py-24 px-4 overflow-hidden">
                <Card className="!p-16 text-center space-y-12 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full -mr-48 -mt-48 blur-[100px]" />

                    <div className="relative space-y-6">
                        <div className="w-24 h-24 bg-primary-500/10 rounded-[10px] flex items-center justify-center mx-auto shadow-inner text-primary-500">
                            <HiOutlineDocumentText className="w-12 h-12" />
                        </div>
                        <div className="space-y-3">
                            <h1 className="text-5xl font-black text-surface-900 dark:text-white tracking-tighter uppercase">Knowledge <GradientText>Validation</GradientText></h1>
                            <p className="text-surface-600 dark:text-surface-400 text-xl font-medium max-w-xl mx-auto">
                                Validate your knowledge with AI-driven simulations tailored to your syllabus density.
                            </p>
                        </div>
                    </div>

                    <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-8 text-left max-w-4xl mx-auto">
                        <Select
                            label="Complexity Level"
                            value={config.difficulty}
                            onChange={(val) => setConfig({ ...config, difficulty: val })}
                            options={[
                                { value: 'easy', label: 'Foundational' },
                                { value: 'medium', label: 'Competitive' },
                                { value: 'hard', label: 'Elite' }
                            ]}
                        />
                        <Select
                            label="Question Quantity"
                            value={config.count}
                            onChange={(val) => setConfig({ ...config, count: val })}
                            options={[
                                { value: 5, label: '5 Questions' },
                                { value: 10, label: '10 Questions' },
                                { value: 20, label: '20 Questions' }
                            ]}
                        />
                        <Select
                            label="Test Architecture"
                            value={config.type}
                            onChange={(val) => setConfig({ ...config, type: val })}
                            options={[
                                { value: 'mcq', label: 'Multiple Choice' },
                                { value: 'theory', label: 'Theoretical' },
                                { value: 'mixed', label: 'Hybrid Format' }
                            ]}
                        />
                    </div>

                    <div className="relative flex justify-center pt-8">
                        <Button
                            variant="primary"
                            onClick={handleGenerateExam}
                            className="!px-16 !py-5 !text-xl !rounded-[10px] shadow-2xl shadow-primary-500/20"
                        >
                            <div className="flex items-center gap-3">
                                <HiSparkles className="w-6 h-6" />
                                <span>Initialize Validation Session</span>
                            </div>
                        </Button>
                    </div>
                </Card>
            </div>
        );
    }

    if (showResults) {
        const score = calculateScore();
        const total = examData.questions.filter(q => q.type === 'mcq').reduce((acc, q) => acc + (q.points || 1), 0);
        const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

        return (
            <div className="max-w-5xl mx-auto py-24 px-4 space-y-16 animate-fadeIn">
                <Card className="!p-16 text-center space-y-12 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-white/5">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-primary-500 shadow-[0_0_20px_rgba(139,92,246,0.5)]"
                        />
                    </div>

                    <div className="space-y-6">
                        <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto text-green-500 relative">
                            <HiOutlineCheckCircle className="w-14 h-14" />
                            <div className="absolute -inset-4 border-4 border-green-500/10 rounded-full animate-ping" />
                        </div>
                        <h2 className="text-5xl font-black text-surface-900 dark:text-white tracking-tighter uppercase">Session <GradientText>Complete</GradientText></h2>
                        <p className="text-surface-600 dark:text-surface-400 text-xl font-medium">Performance intelligence breakdown finalized.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
                        <div className="p-10 bg-white/40 dark:bg-white/5 rounded-[10px] border border-white/50 dark:border-white/5 shadow-xl">
                            <div className="text-6xl font-black text-primary-500 leading-none mb-4">{score}/{total}</div>
                            <div className="text-[10px] font-black text-surface-500 uppercase tracking-widest uppercase">Raw Intelligence Score</div>
                        </div>
                        <div className="p-10 bg-white/40 dark:bg-white/5 rounded-[10px] border border-white/50 dark:border-white/5 shadow-xl">
                            <div className="text-6xl font-black text-accent-500 leading-none mb-4">{percentage}%</div>
                            <div className="text-[10px] font-black text-surface-500 uppercase tracking-widest uppercase">Mastery Percentage</div>
                        </div>
                    </div>

                    <div className="space-y-12 text-left pt-12">
                        <h3 className="text-3xl font-black text-surface-900 dark:text-white border-b border-white/10 pb-8 uppercase tracking-tighter">Strategic Feedback</h3>
                        {examData.questions.map((q, idx) => (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                key={idx}
                                className="space-y-6 p-10 rounded-[10px] bg-white/30 dark:bg-white/5 border border-white/40 dark:border-white/5 group hover:border-primary-500/20 transition-all duration-300"
                            >
                                <div className="flex items-start justify-between gap-6">
                                    <h4 className="text-xl font-bold text-surface-900 dark:text-white leading-tight">
                                        <span className="text-primary-500 mr-3 opacity-50 font-black">#0{idx + 1}</span>
                                        {q.question}
                                    </h4>
                                    {q.type === 'mcq' && (
                                        <Badge variant={userAnswers[q.id] === q.correct_answer ? 'primary' : 'surface'}>
                                            {userAnswers[q.id] === q.correct_answer ? 'Precision' : 'Misaligned'}
                                        </Badge>
                                    )}
                                </div>

                                <div className="space-y-4 pl-12 border-l-2 border-white/5">
                                    <div className="flex flex-col gap-2">
                                        <span className="text-[10px] font-black text-surface-400 uppercase tracking-widest">Selected Answer</span>
                                        <span className={`text-base font-bold ${q.type === 'mcq' ? (userAnswers[q.id] === q.correct_answer ? 'text-green-500' : 'text-red-500') : 'text-surface-700 dark:text-white'}`}>
                                            {userAnswers[q.id] || 'NO DATA'}
                                        </span>
                                    </div>

                                    {q.type === 'mcq' && userAnswers[q.id] !== q.correct_answer && (
                                        <div className="flex flex-col gap-2">
                                            <span className="text-[10px] font-black text-surface-400 uppercase tracking-widest">System Key</span>
                                            <span className="text-base font-bold text-green-500">{q.correct_answer}</span>
                                        </div>
                                    )}

                                    <div className="mt-6 p-6 rounded-[10px] bg-white/50 dark:bg-surface-950 border border-white/50 dark:border-white/5">
                                        <div className="text-[10px] font-black text-primary-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <HiSparkles className="w-4 h-4" /> Coach's Deep Intel
                                        </div>
                                        <div className="text-sm font-medium text-surface-600 dark:text-surface-400 leading-relaxed font-italic">
                                            <MarkdownRenderer content={q.explanation} />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 pt-12">
                        <Button
                            variant="secondary"
                            onClick={() => setExamData(null)}
                            className="flex-1 !py-5 !rounded-[10px]"
                        >
                            <HiOutlineRefresh className="w-5 h-5 mr-3" />
                            Restart Session
                        </Button>
                        <Button
                            onClick={() => window.print()}
                            className="flex-1 !py-5 !rounded-[10px]"
                        >
                            Export Intel Report
                        </Button>
                    </div>
                </Card>
            </div>
        );
    }

    const currentQuestion = examData.questions[currentQuestionIndex];

    return (
        <div className="max-w-5xl mx-auto py-24 px-4 space-y-12 animate-fadeIn relative">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-4">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-[10px] bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-500 text-3xl font-black shadow-xl">
                        {currentQuestionIndex + 1}
                    </div>
                    <div className="space-y-1">
                        <h2 className="text-3xl font-black text-surface-900 dark:text-white tracking-tighter uppercase leading-none">Intelligence Check</h2>
                        <div className="flex items-center gap-3">
                            <Badge variant="primary">{currentQuestionIndex + 1} of {examData.questions.length}</Badge>
                            <Badge variant="surface">{currentQuestion.topic}</Badge>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-[10px] bg-white/50 dark:bg-white/5 border border-white/50 dark:border-white/5 shadow-sm text-surface-500 font-black">
                    <HiOutlineClock className="w-6 h-6 text-primary-500" />
                    <span className="text-base tracking-widest uppercase">{examData.exam_info.estimated_time}</span>
                </div>
            </div>

            <div className="w-full h-2.5 bg-white/5 rounded-[10px] overflow-hidden mb-12 shadow-inner">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIndex + 1) / examData.questions.length) * 100}%` }}
                    className="h-full bg-gradient-to-r from-primary-600 to-primary-400 shadow-[0_0_15px_rgba(139,92,246,0.3)]"
                />
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentQuestionIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="relative"
                >
                    <Card className="!p-12 space-y-12 overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-[80px]" />

                        <h3 className="text-3xl font-black text-surface-900 dark:text-white leading-[1.2] relative tracking-tight">
                            {currentQuestion.question}
                        </h3>

                        {currentQuestion.type === 'mcq' ? (
                            <div className="grid grid-cols-1 gap-6 relative">
                                {currentQuestion.options.map((option, idx) => (
                                    <motion.button
                                        whileHover={{ x: 10 }}
                                        key={idx}
                                        onClick={() => handleAnswerSelect(currentQuestion.id, option)}
                                        className={`w-full text-left p-8 rounded-[10px] border-2 transition-all duration-300 flex items-center gap-6 group relative overflow-hidden ${userAnswers[currentQuestion.id] === option
                                            ? 'bg-primary-500/10 border-primary-500 shadow-xl shadow-primary-500/10'
                                            : 'bg-white/40 dark:bg-white/5 border-white/10 dark:border-white/5 hover:border-white/30 dark:hover:border-white/20'
                                            }`}
                                    >
                                        <div className={`w-12 h-12 rounded-[10px] flex items-center justify-center text-xl font-black transition-all duration-500 ${userAnswers[currentQuestion.id] === option
                                            ? 'bg-primary-500 text-white rotate-12'
                                            : 'bg-surface-200 dark:bg-white/10 text-surface-500'
                                            }`}>
                                            {String.fromCharCode(65 + idx)}
                                        </div>
                                        <span className={`text-lg font-bold transition-colors ${userAnswers[currentQuestion.id] === option ? 'text-primary-700 dark:text-primary-300' : 'text-surface-700 dark:text-surface-300'}`}>
                                            {option}
                                        </span>
                                    </motion.button>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-6 relative">
                                <TextArea
                                    value={userAnswers[currentQuestion.id] || ''}
                                    onChange={(e) => handleAnswerSelect(currentQuestion.id, e.target.value)}
                                    placeholder="Execute answer drafting..."
                                    className="!min-h-[300px] !text-xl !p-10 !rounded-[10px]"
                                />
                                <div className="flex items-center gap-3 text-xs font-black text-surface-400 uppercase tracking-widest ml-4">
                                    <div className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse" />
                                    System Comparison will be available post-submission
                                </div>
                            </div>
                        )}

                        <div className="flex items-center justify-between pt-12 border-t border-white/10 relative">
                            <button
                                onClick={handlePrev}
                                disabled={currentQuestionIndex === 0}
                                className="flex items-center gap-3 font-black text-surface-400 hover:text-primary-500 disabled:opacity-20 transition-all uppercase tracking-widest text-xs outline-none"
                            >
                                <HiOutlineChevronLeft className="w-6 h-6" />
                                Previous Phase
                            </button>
                            <Button
                                variant="primary"
                                onClick={handleNext}
                                className="!px-12 !py-4 !rounded-[10px] flex items-center gap-3"
                            >
                                {currentQuestionIndex === examData.questions.length - 1 ? 'Analyze Results' : 'Next Intelligence'}
                                <HiOutlineChevronRight className="w-6 h-6" />
                            </Button>
                        </div>
                    </Card>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default MockExamPage;
