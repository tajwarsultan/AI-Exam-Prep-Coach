import PropTypes from 'prop-types';
import { useCallback, useState } from 'react';
import { AppContext, initialState } from '../hooks/useAppContext';

const AppProvider = ({ children }) => {
  const [state, setState] = useState(initialState);

  const actions = {
    setSyllabus: useCallback((syllabus) => {
      if (typeof syllabus !== 'string') {
        console.warn('setSyllabus: Expected string, received:', typeof syllabus);
        return;
      }
      setState(prev => ({ ...prev, syllabus, error: null }));
    }, []),

    setExamDate: useCallback((examDate) => {
      if (typeof examDate !== 'string') {
        console.warn('setExamDate: Expected string, received:', typeof examDate);
        return;
      }
      setState(prev => ({ ...prev, examDate, error: null }));
    }, []),

    setRevisionPlan: useCallback((plan) => {
      if (!Array.isArray(plan)) {
        console.warn('setRevisionPlan: Expected array, received:', typeof plan);
        return;
      }
      setState(prev => ({ 
        ...prev, 
        revisionPlan: [...plan],
        error: null 
      }));
    }, []),

    setTimeline: useCallback((timeline) => {
      if (typeof timeline !== 'string') {
        console.warn('setTimeline: Expected string, received:', typeof timeline);
        return;
      }
      setState(prev => ({ ...prev, timeline, error: null }));
    }, []),

    setResources: useCallback((resources) => {
      if (!Array.isArray(resources)) {
        console.warn('setResources: Expected array, received:', typeof resources);
        return;
      }
      setState(prev => ({ 
        ...prev, 
        resources: [...resources],
        error: null 
      }));
    }, []),

    setStudyTips: useCallback((studyTips) => {
      if (!Array.isArray(studyTips)) {
        console.warn('setStudyTips: Expected array, received:', typeof studyTips);
        return;
      }
      setState(prev => ({ 
        ...prev, 
        studyTips: [...studyTips],
        error: null 
      }));
    }, []),

    setCurrentTopic: useCallback((topic) => {
      if (topic !== null && typeof topic !== 'object') {
        console.warn('setCurrentTopic: Expected object or null, received:', typeof topic);
        return;
      }
      setState(prev => ({ 
        ...prev, 
        currentTopic: topic ? { ...topic } : null,
        error: null 
      }));
    }, []),

    setExplanation: useCallback((explanation) => {
      if (typeof explanation !== 'string') {
        console.warn('setExplanation: Expected string, received:', typeof explanation);
        return;
      }
      setState(prev => ({ ...prev, explanation, error: null }));
    }, []),

    setLoading: useCallback((isLoading) => {
      if (typeof isLoading !== 'boolean') {
        console.warn('setLoading: Expected boolean, received:', typeof isLoading);
        return;
      }
      setState(prev => ({ ...prev, isLoading }));
    }, []),

    setError: useCallback((error) => {
      if (error !== null && typeof error !== 'string') {
        console.warn('setError: Expected string or null, received:', typeof error);
        return;
      }
      setState(prev => ({ ...prev, error, isLoading: false }));
    }, []),

    clearError: useCallback(() => {
      setState(prev => ({ ...prev, error: null }));
    }, []),

    resetState: useCallback(() => {
      setState(initialState);
    }, []),

    updateState: useCallback((updates) => {
      if (typeof updates !== 'object' || updates === null) {
        console.warn('updateState: Expected object, received:', typeof updates);
        return;
      }
      setState(prev => ({ ...prev, ...updates }));
    }, []),

    updateRevisionPlanItem: useCallback((index, updates) => {
      if (typeof index !== 'number' || typeof updates !== 'object') {
        console.warn('updateRevisionPlanItem: Expected number and object, received:', typeof index, typeof updates);
        return;
      }
      setState(prev => ({
        ...prev,
        revisionPlan: prev.revisionPlan.map((item, i) => 
          i === index ? { ...item, ...updates } : item
        )
      }));
    }, []),

    // Adaptive scheduling actions
    setOriginalPlan: useCallback((plan) => {
      if (!Array.isArray(plan)) {
        console.warn('setOriginalPlan: Expected array, received:', typeof plan);
        return;
      }
      setState(prev => ({ 
        ...prev, 
        originalPlan: [...plan],
        planStartDate: new Date().toISOString().split('T')[0]
      }));
    }, []),

    setAdaptiveMode: useCallback((isAdaptive) => {
      if (typeof isAdaptive !== 'boolean') {
        console.warn('setAdaptiveMode: Expected boolean, received:', typeof isAdaptive);
        return;
      }
      setState(prev => ({ ...prev, isAdaptiveMode: isAdaptive }));
    }, []),

    setShowAdaptivePrompt: useCallback((show) => {
      if (typeof show !== 'boolean') {
        console.warn('setShowAdaptivePrompt: Expected boolean, received:', typeof show);
        return;
      }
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
  };

  const contextValue = {
    state,
    actions,
  };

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