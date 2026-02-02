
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

  // Find which step should be active today
  let currentDay = 0;
  let scheduledStep = null;

  for (let i = 0; i < revisionPlan.length; i++) {
    const step = revisionPlan[i];
    const stepEndDay = currentDay + step.duration_days - 1;

    if (daysDiff >= currentDay && daysDiff <= stepEndDay) {
      scheduledStep = step;
      break;
    }
    currentDay += step.duration_days;
  }

  // If the scheduled step is already completed, find the next incomplete step
  if (scheduledStep && scheduledStep.completed) {
    const nextIncomplete = revisionPlan.find(step => !step.completed);
    if (nextIncomplete) {
      return {
        topic: nextIncomplete.title,
        description: nextIncomplete.description,
        estimatedDuration: `${nextIncomplete.duration_days} day${nextIncomplete.duration_days > 1 ? 's' : ''}`,
        deliverables: nextIncomplete.deliverables || [],
        completed: nextIncomplete.completed || false
      };
    }
  }

  // If we have a scheduled step (and it's not completed, or it was the last one)
  if (scheduledStep) {
    return {
      topic: scheduledStep.title,
      description: scheduledStep.description,
      estimatedDuration: `${scheduledStep.duration_days} day${scheduledStep.duration_days > 1 ? 's' : ''}`,
      deliverables: scheduledStep.deliverables || [],
      completed: scheduledStep.completed || false
    };
  }

  // If we haven't reached the end of the plan but no scheduled step found (e.g. daysDiff < 0 or > total)
  // Fallback to first incomplete or last step
  const fallbackTopic = revisionPlan.find(step => !step.completed) || revisionPlan[revisionPlan.length - 1];
  return {
    topic: fallbackTopic.title,
    description: fallbackTopic.description,
    estimatedDuration: `${fallbackTopic.duration_days} day${fallbackTopic.duration_days > 1 ? 's' : ''}`,
    deliverables: fallbackTopic.deliverables || [],
    completed: fallbackTopic.completed || false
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