import PropTypes from 'prop-types';
import { useCallback, useState, useEffect } from 'react';
import { AppContext, initialState } from '../hooks/useAppContext';

const AppProvider = ({ children }) => {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem('ai_prep_coach_state');
    return saved ? JSON.parse(saved) : initialState;
  });

  useEffect(() => {
    localStorage.setItem('ai_prep_coach_state', JSON.stringify(state));
  }, [state]);

  const actions = {
    // ... existing actions ...
    setSyllabus: useCallback((syllabus) => {
      setState(prev => ({ ...prev, syllabus, error: null }));
    }, []),

    setExamDate: useCallback((examDate) => {
      setState(prev => ({ ...prev, examDate, error: null }));
    }, []),

    setPlanStartDate: useCallback((planStartDate) => {
      setState(prev => ({ ...prev, planStartDate, error: null }));
    }, []),

    setRevisionPlan: useCallback((plan) => {
      setState(prev => ({ ...prev, revisionPlan: [...plan], error: null }));
    }, []),

    setTimeline: useCallback((timeline) => {
      setState(prev => ({ ...prev, timeline, error: null }));
    }, []),

    setResources: useCallback((resources) => {
      setState(prev => ({ ...prev, resources: [...resources], error: null }));
    }, []),

    setStudyTips: useCallback((studyTips) => {
      setState(prev => ({ ...prev, studyTips: [...studyTips], error: null }));
    }, []),

    setCurrentTopic: useCallback((topic) => {
      setState(prev => ({ ...prev, currentTopic: topic ? { ...topic } : null, error: null }));
    }, []),

    setExplanation: useCallback((explanation) => {
      setState(prev => ({ ...prev, explanation, error: null }));
    }, []),

    setLoading: useCallback((isLoading) => {
      setState(prev => ({ ...prev, isLoading }));
    }, []),

    setError: useCallback((error) => {
      setState(prev => ({ ...prev, error, isLoading: false }));
    }, []),

    clearError: useCallback(() => {
      setState(prev => ({ ...prev, error: null }));
    }, []),

    resetState: useCallback(() => {
      setState(initialState);
      localStorage.removeItem('ai_prep_coach_state');
    }, []),

    updateState: useCallback((updates) => {
      setState(prev => ({ ...prev, ...updates }));
    }, []),

    updateRevisionPlanItem: useCallback((index, updates) => {
      setState(prev => ({
        ...prev,
        revisionPlan: prev.revisionPlan.map((item, i) => {
          if (i === index) {
            const newItem = { ...item, ...updates };
            if (updates.completed && !item.completed) {
              newItem.completedAt = new Date().toISOString();
            }
            return newItem;
          }
          return item;
        })
      }));
    }, []),

    setOriginalPlan: useCallback((plan) => {
      setState(prev => ({
        ...prev,
        originalPlan: [...plan],
        planStartDate: new Date().toISOString().split('T')[0]
      }));
    }, []),

    setAdaptiveMode: useCallback((isAdaptive) => {
      setState(prev => ({ ...prev, isAdaptiveMode: isAdaptive }));
    }, []),

    setShowAdaptivePrompt: useCallback((show) => {
      setState(prev => ({ ...prev, showAdaptivePrompt: show }));
    }, []),

    replaceWithAdaptivePlan: useCallback((newPlan, timeline, resources, studyTips) => {
      setState(prev => ({
        ...prev,
        revisionPlan: [...newPlan],
        timeline: timeline || prev.timeline,
        resources: resources || prev.resources,
        studyTips: studyTips || prev.studyTips,
        isAdaptiveMode: true,
        showAdaptivePrompt: false
      }));
    }, []),

    setLanguage: useCallback((language) => {
      setState(prev => ({ ...prev, language }));
    }, []),
  };

  const contextValue = { state, actions };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

AppProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AppProvider;