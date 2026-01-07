import { createContext, useContext } from 'react';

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

export { AppContext, initialState };
