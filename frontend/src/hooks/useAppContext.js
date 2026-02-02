import { createContext, useContext } from 'react';

const initialState = {
  syllabus: '',
  examDate: '',
  revisionPlan: [],
  timeline: '',
  resources: [],
  studyTips: [],
  currentTopic: null,
  explanation: '',
  isLoading: false,
  error: null,
  // Adaptive scheduling state
  originalPlan: [],
  planStartDate: null,
  isAdaptiveMode: false,
  showAdaptivePrompt: false,
  language: 'English',
};

const AppContext = createContext(null);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export { AppContext, initialState };
