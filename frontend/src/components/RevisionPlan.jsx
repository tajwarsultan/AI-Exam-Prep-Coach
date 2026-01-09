import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { shouldShowAdaptivePrompt } from '../utils/adaptiveScheduling';
import AdaptiveSchedulingPrompt from './AdaptiveSchedulingPrompt';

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

  console.log("revision",state);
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
        
        {typeof timeline === 'object' && timeline.phases && Array.isArray(timeline.phases) && (
          <div className="max-w-5xl mx-auto mb-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-blue-800">Study Timeline</h3>
              </div>
              
              {(() => {
              
                if (typeof timeline === 'object' && timeline.phases && Array.isArray(timeline.phases)) {
                  return (
                    <div className="space-y-6">
                      {/* Overview */}
                      {timeline.overview && (
                        <div className="text-sm text-blue-700 bg-white/60 rounded-lg p-3 mb-4">
                          {timeline.overview}
                        </div>
                      )}
                      
                      {/* Visual Timeline */}
                      <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute left-6 top-8 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-purple-400"></div>
                        
                        {/* Phases */}
                        <div className="space-y-6">
                          {timeline.phases.map((phase, index) => (
                            <div key={index} className="relative flex items-start gap-4">
                              {/* Phase Circle */}
                              <div className="relative z-10 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-sm">{index + 1}</span>
                              </div>
                              
                              {/* Phase Content */}
                              <div className="flex-1 bg-white/80 rounded-lg p-4 shadow-sm border border-white/50">
                                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                                  <h4 className="font-bold text-blue-800 text-base">{phase.name}</h4>
                                  <div className="flex items-center gap-2">
                                    <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full">
                                      {phase.duration}
                                    </span>
                                    {phase.weeks && (
                                      <span className="bg-purple-100 text-purple-700 text-xs font-medium px-2 py-1 rounded-full">
                                        {phase.weeks.join(', ')}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                
                                <p className="text-blue-700 text-sm mb-3">{phase.description}</p>
                                
                                {/* Topics in this phase */}
                                {phase.topics && phase.topics.length > 0 && (
                                  <div className="flex flex-wrap gap-1">
                                    {phase.topics.map((topic, topicIndex) => (
                                      <span key={topicIndex} className="bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded border border-blue-200">
                                        {topic}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Total Duration */}
                      {timeline.total_duration && (
                        <div className="text-center">
                          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            {timeline.total_duration}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }
                
                // If timeline is not structured properly, don't show anything
                return null;
              })()}
            </div>
          </div>
        )}

        {/* Today's Focus Card */}
        <div className="max-w-4xl mx-auto mb-8">
          {(() => {
            // Calculate today's topic based on actual dates
            const getTodaysTopic = () => {
              if (!planStartDate || !revisionPlan.length) {
                return revisionPlan.find(step => !step.completed);
              }
              
              const startDate = new Date(planStartDate);
              const today = new Date();
              const daysDiff = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
              
              // If we haven't started yet (future start date)
              if (daysDiff < 0) {
                return revisionPlan[0];
              }
              
              // Calculate which step should be active today
              let currentDay = 0;
              
              for (let i = 0; i < revisionPlan.length; i++) {
                const step = revisionPlan[i];
                const stepEndDay = currentDay + step.duration_days - 1;
                
                // If today falls within this step's duration
                if (daysDiff >= currentDay && daysDiff <= stepEndDay) {
                  return step; // Return the scheduled step regardless of completion
                }
                
                currentDay += step.duration_days;
              }
              
              // If we're past all planned days, return first incomplete
              return revisionPlan.find(step => !step.completed) || revisionPlan[revisionPlan.length - 1];
            };
            
            const todaysTopic = getTodaysTopic();
            const allCompleted = revisionPlan.every(step => step.completed);
            
            if (allCompleted) {
              return (
                <div 
                  onClick={handleNavigateToFocus}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 text-white shadow-xl cursor-pointer transform hover:scale-105 transition-all duration-200 hover:shadow-2xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-green-100 text-sm font-medium uppercase tracking-wide">PLAN COMPLETED</p>
                          <h3 className="text-2xl font-bold">Congratulations!</h3>
                        </div>
                      </div>
                      <p className="text-green-100 text-lg">
                        You've successfully completed your entire revision plan. You're ready for your exam!
                      </p>
                    </div>
                    <div className="ml-6">
                      <svg className="w-8 h-8 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              );
            } else if (todaysTopic) {
              // Check if today's topic is completed
              if (todaysTopic.completed) {
                return (
                  <div 
                    onClick={handleNavigateToFocus}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white shadow-xl cursor-pointer transform hover:scale-105 transition-all duration-200 hover:shadow-2xl"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-blue-100 text-sm font-medium uppercase tracking-wide">TODAY'S FOCUS</p>
                            <h3 className="text-2xl font-bold">Goal Completed!</h3>
                          </div>
                        </div>
                        <p className="text-blue-100 text-lg mb-2">
                          Great job! You've completed today's study session.
                        </p>
                        <p className="text-white font-semibold">
                          ✅ {todaysTopic.title}
                        </p>
                      </div>
                      <div className="ml-6">
                        <svg className="w-8 h-8 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                );
              } else {
                return (
                  <div 
                    onClick={handleNavigateToFocus}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white shadow-xl cursor-pointer transform hover:scale-105 transition-all duration-200 hover:shadow-2xl"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                            {/* Brain Icon */}
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L7 12.5l2.091 2.091a2.25 2.25 0 01.659 1.591v5.714M14.25 3.104v5.714a2.25 2.25 0 00.659 1.591L17 12.5l-2.091 2.091a2.25 2.25 0 00-.659 1.591v5.714M12 12h.01" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-blue-100 text-sm font-medium uppercase tracking-wide">TODAY'S FOCUS</p>
                            <h3 className="text-2xl font-bold">AI Exam Prep:</h3>
                          </div>
                        </div>
                        <p className="text-white text-xl font-semibold mb-2">
                          {todaysTopic.title}
                        </p>
                        <p className="text-blue-100">
                          Jump into today's focus and begin your path to exam success
                        </p>
                      </div>
                      <div className="ml-6">
                        <svg className="w-8 h-8 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                );
              }
            } else {
              return (
                <div 
                  onClick={handleNavigateToFocus}
                  className="bg-gradient-to-r from-gray-500 to-gray-600 rounded-2xl p-8 text-white shadow-xl cursor-pointer transform hover:scale-105 transition-all duration-200 hover:shadow-2xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-gray-100 text-sm font-medium uppercase tracking-wide">STUDY SESSION</p>
                          <h3 className="text-2xl font-bold">Continue Learning</h3>
                        </div>
                      </div>
                      <p className="text-gray-100 text-lg">
                        Keep up the great work on your revision journey
                      </p>
                    </div>
                    <div className="ml-6">
                      <svg className="w-8 h-8 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              );
            }
          })()}
        </div>
      </div>

      {/* Study Steps - Visual Timeline */}
      <div className="mb-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Study Journey</h2>
          <p className="text-gray-600">Follow your personalized day-wise study plan</p>
        </div>
        
        {(() => {
          // Group steps into phases based on their position
          const groupStepsIntoPhases = (steps) => {
            const totalSteps = steps.length;
            const phases = [];
            
            if (totalSteps <= 6) {
              // Small plan: 2 phases
              const mid = Math.ceil(totalSteps / 2);
              phases.push({
                name: "Foundation Phase",
                color: "from-blue-500 to-cyan-500",
                bgColor: "from-blue-50 to-cyan-50",
                steps: steps.slice(0, mid)
              });
              phases.push({
                name: "Mastery Phase", 
                color: "from-purple-500 to-pink-500",
                bgColor: "from-purple-50 to-pink-50",
                steps: steps.slice(mid)
              });
            } else if (totalSteps <= 10) {
              // Medium plan: 3 phases
              const third = Math.ceil(totalSteps / 3);
              phases.push({
                name: "Foundation Phase",
                color: "from-blue-500 to-cyan-500", 
                bgColor: "from-blue-50 to-cyan-50",
                steps: steps.slice(0, third)
              });
              phases.push({
                name: "Application Phase",
                color: "from-green-500 to-teal-500",
                bgColor: "from-green-50 to-teal-50", 
                steps: steps.slice(third, third * 2)
              });
              phases.push({
                name: "Mastery Phase",
                color: "from-purple-500 to-pink-500",
                bgColor: "from-purple-50 to-pink-50",
                steps: steps.slice(third * 2)
              });
            } else {
              // Large plan: 4 phases
              const quarter = Math.ceil(totalSteps / 4);
              phases.push({
                name: "Foundation Phase",
                color: "from-blue-500 to-cyan-500",
                bgColor: "from-blue-50 to-cyan-50", 
                steps: steps.slice(0, quarter)
              });
              phases.push({
                name: "Building Phase", 
                color: "from-green-500 to-teal-500",
                bgColor: "from-green-50 to-teal-50",
                steps: steps.slice(quarter, quarter * 2)
              });
              phases.push({
                name: "Application Phase",
                color: "from-orange-500 to-red-500",
                bgColor: "from-orange-50 to-red-50",
                steps: steps.slice(quarter * 2, quarter * 3)
              });
              phases.push({
                name: "Mastery Phase",
                color: "from-purple-500 to-pink-500", 
                bgColor: "from-purple-50 to-pink-50",
                steps: steps.slice(quarter * 3)
              });
            }
            
            return phases;
          };

          const phases = groupStepsIntoPhases(revisionPlan);
          let dayCounter = 1;

          return (
            <div className="max-w-6xl mx-auto">
              {phases.map((phase, phaseIndex) => (
                <div key={phaseIndex} className="mb-12 last:mb-0">
                  {/* Phase Header */}
                  <div className="text-center mb-8">
                    <div className={`inline-flex items-center gap-3 bg-gradient-to-r ${phase.color} text-white px-6 py-3 rounded-full shadow-lg`}>
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="font-bold text-sm">{phaseIndex + 1}</span>
                      </div>
                      <span className="font-bold text-lg">{phase.name}</span>
                    </div>
                  </div>

                  {/* Phase Timeline */}
                  <div className="relative">
                    {/* Main Vertical Timeline - Desktop */}
                    <div className={`hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-gradient-to-b ${phase.color} opacity-30`} 
                         style={{top: '40px', bottom: '40px'}}></div>
                    
                    {/* Main Vertical Timeline - Mobile */}
                    <div className={`md:hidden absolute left-8 w-0.5 bg-gradient-to-b ${phase.color} opacity-30`} 
                         style={{top: '30px', bottom: '30px'}}></div>
                    
                    {/* Steps in Phase */}
                    <div className="space-y-12 md:space-y-16">
                      {phase.steps.map((item, stepIndex) => {
                        const isEven = stepIndex % 2 === 0;
                        const currentDay = dayCounter;
                        dayCounter += item.duration_days;
                        
                        return (
                          <div key={stepIndex} className="relative">
                            {/* Desktop Layout */}
                            <div className="hidden md:block">
                              {/* Central Circle */}
                              <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2 z-20">
                                <div className={`w-12 h-12 rounded-full border-3 border-white shadow-lg flex items-center justify-center ${
                                  item.completed 
                                    ? 'bg-green-500' 
                                    : `bg-gradient-to-r ${phase.color}`
                                }`}>
                                  {item.completed ? (
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                  ) : (
                                    <div className="text-center">
                                      <div className="text-white font-bold text-xs">{currentDay}</div>
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                             
                            </div>

                            {/* Mobile Layout */}
                            <div className="md:hidden">
                              {/* Left Circle */}
                              <div className="absolute left-8 transform -translate-x-1/2 top-8 z-20">
                                <div className={`w-10 h-10 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                                  item.completed 
                                    ? 'bg-green-500' 
                                    : `bg-gradient-to-r ${phase.color}`
                                }`}>
                                  {item.completed ? (
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                  ) : (
                                    <div className="text-center">
                                      <div className="text-white font-bold text-xs">{currentDay}</div>
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                              
                            </div>

                            {/* Content Card */}
                            <div className={`md:flex ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                              <div className={`w-full md:max-w-md ${isEven ? 'md:mr-8' : 'md:ml-8'} pl-16 pr-4 md:pl-0 md:pr-0`}>
                                <div className={`bg-gradient-to-r ${phase.bgColor} rounded-xl p-4 md:p-6 shadow-lg border border-white/50 ${
                                  item.completed ? 'opacity-75' : ''
                                }`}>
                                  {/* Step Header */}
                                  <div className="mb-3 md:mb-4">
                                    <h3 className={`font-bold text-sm md:text-lg leading-tight mb-2 ${
                                      item.completed ? 'text-gray-600 line-through' : 'text-gray-800'
                                    }`}>
                                      {item.title}
                                    </h3>
                                    <div className="flex flex-wrap items-center gap-1 md:gap-2 mb-3">
                                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                                        item.completed 
                                          ? 'bg-green-100 text-green-700' 
                                          : 'bg-white/70 text-gray-700'
                                      }`}>
                                        {item.completed ? 'Completed' : `${item.duration_days} day${item.duration_days > 1 ? 's' : ''}`}
                                      </span>
                                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-blue-100 text-blue-700 border border-blue-200">
                                        Day {currentDay}{item.duration_days > 1 ? `-${currentDay + item.duration_days - 1}` : ''}
                                      </span>
                                    </div>
                                  </div>

                                  {/* Description */}
                                  <p className={`text-xs md:text-sm mb-3 md:mb-4 leading-relaxed ${
                                    item.completed ? 'text-gray-500' : 'text-gray-700'
                                  }`}>
                                    {item.description}
                                  </p>

                                  {/* Deliverables */}
                                  {item.deliverables && item.deliverables.length > 0 && (
                                    <div className="bg-white/60 rounded-lg p-2 md:p-3">
                                      <h4 className="flex items-center gap-2 font-semibold text-gray-700 text-xs md:text-sm mb-2">
                                        <svg className="w-3 h-3 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Tasks
                                      </h4>
                                      <ul className="space-y-1">
                                        {item.deliverables.map((deliverable, idx) => (
                                          <li key={idx} className="flex items-start gap-2">
                                            <span className="text-green-500 text-xs mt-0.5 flex-shrink-0">•</span>
                                            <span className={`text-xs leading-relaxed break-words ${
                                              item.completed ? 'text-gray-500 line-through' : 'text-gray-600'
                                            }`}>
                                              {deliverable}
                                            </span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })()}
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