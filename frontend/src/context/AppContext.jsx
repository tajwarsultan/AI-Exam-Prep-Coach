import PropTypes from 'prop-types';
import { createContext, useCallback, useContext, useState } from 'react';

const initialState = {
  syllabus: '',
  examDate: '',
  revisionPlan: [],
  currentTopic: null,
  explanation: '',
  isLoading: false,
  error: null,
};

const AppContext = createContext(null);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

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

export { AppContext, AppProvider };
