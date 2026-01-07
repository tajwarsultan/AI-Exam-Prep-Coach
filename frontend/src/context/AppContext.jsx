/**
 * AppContext - Global state management with React Context API
 * Provides centralized state management for the AI Study Planner application
 */
import PropTypes from 'prop-types';
import { createContext, useCallback, useContext, useState } from 'react';

/**
 * @typedef {Object} RevisionPlanItem
 * @property {number} day - Sequential day number
 * @property {string} topic - Topic name from syllabus
 * @property {string} estimatedDuration - Estimated study time
 * @property {string} date - ISO date string for the study date
 */

/**
 * @typedef {Object} Topic
 * @property {number} day - Sequential day number
 * @property {string} topic - Topic name
 * @property {string} estimatedDuration - Estimated study time
 * @property {string} date - ISO date string
 * @property {boolean} completed - Whether topic is marked as done
 */

/**
 * @typedef {Object} AppState
 * @property {string} syllabus - User's syllabus content
 * @property {string} examDate - User's exam date (ISO string)
 * @property {RevisionPlanItem[]} revisionPlan - AI-generated revision plan
 * @property {Topic|null} currentTopic - Currently selected topic
 * @property {string} explanation - Current AI explanation content
 * @property {boolean} isLoading - Loading state for async operations
 * @property {string|null} error - Current error message
 */

/**
 * Initial application state
 * @type {AppState}
 */
const initialState = {
  syllabus: '',
  examDate: '',
  revisionPlan: [],
  currentTopic: null,
  explanation: '',
  isLoading: false,
  error: null,
};

/**
 * Application Context
 */
const AppContext = createContext(null);

/**
 * Custom hook to use AppContext with error handling
 * @returns {Object} Context value with state and actions
 * @throws {Error} When used outside of AppProvider
 */
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

/**
 * AppProvider component that provides global state management
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components
 */
const AppProvider = ({ children }) => {
  const [state, setState] = useState(initialState);

  // State update actions with immutable updates and validation
  const actions = {
    /**
     * Update syllabus content
     * @param {string} syllabus - New syllabus content
     */
    setSyllabus: useCallback((syllabus) => {
      if (typeof syllabus !== 'string') {
        console.warn('setSyllabus: Expected string, received:', typeof syllabus);
        return;
      }
      setState(prev => ({ ...prev, syllabus, error: null }));
    }, []),

    /**
     * Update exam date
     * @param {string} examDate - New exam date (ISO string)
     */
    setExamDate: useCallback((examDate) => {
      if (typeof examDate !== 'string') {
        console.warn('setExamDate: Expected string, received:', typeof examDate);
        return;
      }
      setState(prev => ({ ...prev, examDate, error: null }));
    }, []),

    /**
     * Update revision plan
     * @param {RevisionPlanItem[]} plan - New revision plan
     */
    setRevisionPlan: useCallback((plan) => {
      if (!Array.isArray(plan)) {
        console.warn('setRevisionPlan: Expected array, received:', typeof plan);
        return;
      }
      setState(prev => ({ 
        ...prev, 
        revisionPlan: [...plan], // Create new array to ensure immutability
        error: null 
      }));
    }, []),

    /**
     * Update current topic
     * @param {Topic|null} topic - New current topic
     */
    setCurrentTopic: useCallback((topic) => {
      if (topic !== null && typeof topic !== 'object') {
        console.warn('setCurrentTopic: Expected object or null, received:', typeof topic);
        return;
      }
      setState(prev => ({ 
        ...prev, 
        currentTopic: topic ? { ...topic } : null, // Deep copy to ensure immutability
        error: null 
      }));
    }, []),

    /**
     * Update AI explanation content
     * @param {string} explanation - New explanation content
     */
    setExplanation: useCallback((explanation) => {
      if (typeof explanation !== 'string') {
        console.warn('setExplanation: Expected string, received:', typeof explanation);
        return;
      }
      setState(prev => ({ ...prev, explanation, error: null }));
    }, []),

    /**
     * Update loading state
     * @param {boolean} isLoading - New loading state
     */
    setLoading: useCallback((isLoading) => {
      if (typeof isLoading !== 'boolean') {
        console.warn('setLoading: Expected boolean, received:', typeof isLoading);
        return;
      }
      setState(prev => ({ ...prev, isLoading }));
    }, []),

    /**
     * Update error state
     * @param {string|null} error - New error message
     */
    setError: useCallback((error) => {
      if (error !== null && typeof error !== 'string') {
        console.warn('setError: Expected string or null, received:', typeof error);
        return;
      }
      setState(prev => ({ ...prev, error, isLoading: false }));
    }, []),

    /**
     * Clear all error states
     */
    clearError: useCallback(() => {
      setState(prev => ({ ...prev, error: null }));
    }, []),

    /**
     * Reset application state to initial values
     */
    resetState: useCallback(() => {
      setState(initialState);
    }, []),

    /**
     * Update multiple state properties atomically
     * @param {Partial<AppState>} updates - Object with state updates
     */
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
