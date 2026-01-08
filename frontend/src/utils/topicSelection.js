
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

export const selectTopic = (revisionPlan, currentDate = new Date()) => {
  if (!Array.isArray(revisionPlan) || revisionPlan.length === 0) {
    return null;
  }

  // For the new structure, return the first incomplete step
  const pendingTopic = getFirstPendingTopic(revisionPlan);
  if (pendingTopic) {
    // Transform to expected format for TodaysFocus component
    return {
      topic: pendingTopic.title,
      description: pendingTopic.description,
      estimatedDuration: `${pendingTopic.duration_days} day${pendingTopic.duration_days > 1 ? 's' : ''}`,
      deliverables: pendingTopic.deliverables || [],
      completed: pendingTopic.completed || false
    };
  }
  
  return null;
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