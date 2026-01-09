
export const getCurrentTopic = (revisionPlan, currentDate = new Date()) => {
  if (!Array.isArray(revisionPlan) || revisionPlan.length === 0) {
    return null;
  }

  // For the new structure, we'll return the first incomplete step
  // Since the new API doesn't include dates, we'll use a simple approach
  const pendingTopic = revisionPlan.find(item => !item.completed);
  return pendingTopic || null;
};

export const getFirstPendingTopic = (revisionPlan) => {
  if (!Array.isArray(revisionPlan) || revisionPlan.length === 0) {
    return null;
  }

  const pendingTopic = revisionPlan.find(item => !item.completed);
  return pendingTopic || null;
};

export const selectTopic = (revisionPlan, planStartDate, currentDate = new Date()) => {
  if (!Array.isArray(revisionPlan) || revisionPlan.length === 0) {
    return null;
  }

  // If no start date provided, fall back to first incomplete step
  if (!planStartDate) {
    const pendingTopic = getFirstPendingTopic(revisionPlan);
    if (pendingTopic) {
      return {
        topic: pendingTopic.title,
        description: pendingTopic.description,
        estimatedDuration: `${pendingTopic.duration_days} day${pendingTopic.duration_days > 1 ? 's' : ''}`,
        deliverables: pendingTopic.deliverables || [],
        completed: pendingTopic.completed || false
      };
    }
    return null;
  }

  // Calculate today's topic based on actual dates
  const startDate = new Date(planStartDate);
  const today = new Date(currentDate);
  const daysDiff = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
  
  // If we haven't started yet (future start date)
  if (daysDiff < 0) {
    const firstStep = revisionPlan[0];
    return {
      topic: firstStep.title,
      description: firstStep.description,
      estimatedDuration: `${firstStep.duration_days} day${firstStep.duration_days > 1 ? 's' : ''}`,
      deliverables: firstStep.deliverables || [],
      completed: firstStep.completed || false
    };
  }
  
  // Calculate which step should be active today
  let currentDay = 0;
  
  for (let i = 0; i < revisionPlan.length; i++) {
    const step = revisionPlan[i];
    const stepEndDay = currentDay + step.duration_days - 1;
    
    // If today falls within this step's duration
    if (daysDiff >= currentDay && daysDiff <= stepEndDay) {
      return {
        topic: step.title,
        description: step.description,
        estimatedDuration: `${step.duration_days} day${step.duration_days > 1 ? 's' : ''}`,
        deliverables: step.deliverables || [],
        completed: step.completed || false
      };
    }
    
    currentDay += step.duration_days;
  }
  
  // If we're past all planned days, return first incomplete
  const pendingTopic = revisionPlan.find(step => !step.completed) || revisionPlan[revisionPlan.length - 1];
  return {
    topic: pendingTopic.title,
    description: pendingTopic.description,
    estimatedDuration: `${pendingTopic.duration_days} day${pendingTopic.duration_days > 1 ? 's' : ''}`,
    deliverables: pendingTopic.deliverables || [],
    completed: pendingTopic.completed || false
  };
};

export const isTopicForToday = (topic, currentDate = new Date()) => {
  // For the new structure, we'll consider the first incomplete topic as "for today"
  return topic && !topic.completed;
};

export const getPendingTopics = (revisionPlan) => {
  if (!Array.isArray(revisionPlan)) {
    return [];
  }

  return revisionPlan.filter(item => !item.completed);
};

export const getCompletedTopics = (revisionPlan) => {
  if (!Array.isArray(revisionPlan)) {
    return [];
  }

  return revisionPlan.filter(item => item.completed === true);
};

export const topicSelectionService = {
  getCurrentTopic,
  getFirstPendingTopic,
  selectTopic,
  isTopicForToday,
  getPendingTopics,
  getCompletedTopics,
};

export default topicSelectionService;