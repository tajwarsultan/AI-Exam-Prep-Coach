// Utility functions for adaptive scheduling

export const calculateDaysUntilExam = (examDate) => {
  const today = new Date();
  const exam = new Date(examDate);
  const diffTime = exam - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
};

export const calculateExpectedProgress = (revisionPlan, planStartDate) => {
  if (!planStartDate || !revisionPlan.length) return 0;
  
  const startDate = new Date(planStartDate);
  const today = new Date();
  const daysPassed = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
  
  let expectedCompletedDays = 0;
  let currentDay = 0;
  
  for (const step of revisionPlan) {
    currentDay += step.duration_days || 1;
    if (currentDay <= daysPassed) {
      expectedCompletedDays++;
    } else {
      break;
    }
  }
  
  return expectedCompletedDays;
};

export const calculateActualProgress = (revisionPlan) => {
  return revisionPlan.filter(step => step.completed).length;
};

export const isBehindSchedule = (revisionPlan, planStartDate, threshold = 2) => {
  const expectedProgress = calculateExpectedProgress(revisionPlan, planStartDate);
  const actualProgress = calculateActualProgress(revisionPlan);
  
  return (expectedProgress - actualProgress) >= threshold;
};

export const shouldShowAdaptivePrompt = (revisionPlan, planStartDate, examDate) => {
  const daysUntilExam = calculateDaysUntilExam(examDate);
  const isBehind = isBehindSchedule(revisionPlan, planStartDate);
  const hasEnoughTimeToAdapt = daysUntilExam > 3; // At least 3 days left
  
  return isBehind && hasEnoughTimeToAdapt;
};

export const getAdaptiveSchedulingMessage = (revisionPlan, planStartDate, examDate) => {
  const expectedProgress = calculateExpectedProgress(revisionPlan, planStartDate);
  const actualProgress = calculateActualProgress(revisionPlan);
  const daysUntilExam = calculateDaysUntilExam(examDate);
  const remainingTopics = revisionPlan.length - actualProgress;
  
  return {
    expectedProgress,
    actualProgress,
    daysUntilExam,
    remainingTopics,
    message: `You're ${expectedProgress - actualProgress} topics behind schedule. With ${daysUntilExam} days remaining and ${remainingTopics} topics left, would you like to create an adaptive study plan?`
  };
};

export default {
  calculateDaysUntilExam,
  calculateExpectedProgress,
  calculateActualProgress,
  isBehindSchedule,
  shouldShowAdaptivePrompt,
  getAdaptiveSchedulingMessage
};