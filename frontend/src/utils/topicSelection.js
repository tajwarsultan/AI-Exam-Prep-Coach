
export const getCurrentTopic = (revisionPlan, currentDate = new Date()) => {
  if (!Array.isArray(revisionPlan) || revisionPlan.length === 0) {
    return null;
  }

  const today = new Date(currentDate);
  today.setHours(0, 0, 0, 0);
  
  const matchingTopic = revisionPlan.find(item => {
    if (!item.date) {
      return false;
    }
    
    const itemDate = new Date(item.date);
    itemDate.setHours(0, 0, 0, 0);
    
    return itemDate.getTime() === today.getTime();
  });

  return matchingTopic || null;
};

export const getFirstPendingTopic = (revisionPlan) => {
  if (!Array.isArray(revisionPlan) || revisionPlan.length === 0) {
    return null;
  }

  const pendingTopic = revisionPlan.find(item => {
    return !item.completed;
  });

  return pendingTopic || null;
};

export const selectTopic = (revisionPlan, currentDate = new Date()) => {
  if (!Array.isArray(revisionPlan) || revisionPlan.length === 0) {
    return null;
  }

  const currentTopic = getCurrentTopic(revisionPlan, currentDate);
  if (currentTopic) {
    return currentTopic;
  }

  const pendingTopic = getFirstPendingTopic(revisionPlan);
  return pendingTopic;
};

export const isTopicForToday = (topic, currentDate = new Date()) => {
  if (!topic || !topic.date) {
    return false;
  }

  const today = new Date(currentDate);
  today.setHours(0, 0, 0, 0);
  
  const topicDate = new Date(topic.date);
  topicDate.setHours(0, 0, 0, 0);
  
  return topicDate.getTime() === today.getTime();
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