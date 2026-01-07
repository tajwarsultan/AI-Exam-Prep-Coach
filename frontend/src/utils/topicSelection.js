/**
 * Topic selection utilities for the AI Study Planner
 * Handles logic for determining which topic should be displayed based on current date and revision plan
 */

/**
 * Gets the topic assigned for the current date from the revision plan
 * @param {Array} revisionPlan - Array of revision plan items
 * @param {Date} [currentDate] - Current date (defaults to today)
 * @returns {Object|null} - Topic object if found, null if no match
 */
export const getCurrentTopic = (revisionPlan, currentDate = new Date()) => {
  // Handle edge cases
  if (!Array.isArray(revisionPlan) || revisionPlan.length === 0) {
    return null;
  }

  // Normalize current date to start of day for accurate comparison
  const today = new Date(currentDate);
  today.setHours(0, 0, 0, 0);
  
  // Find topic that matches current date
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

/**
 * Gets the first pending (not completed) topic from the revision plan
 * Used as fallback when no topic is assigned for current date
 * @param {Array} revisionPlan - Array of revision plan items
 * @returns {Object|null} - First pending topic if found, null if none available
 */
export const getFirstPendingTopic = (revisionPlan) => {
  // Handle edge cases
  if (!Array.isArray(revisionPlan) || revisionPlan.length === 0) {
    return null;
  }

  // Find first topic that is not completed
  const pendingTopic = revisionPlan.find(item => {
    // If completed property doesn't exist, assume it's pending
    return !item.completed;
  });

  return pendingTopic || null;
};

/**
 * Main topic selection function that combines current date matching with fallback logic
 * Implements the requirements: current date match first, then first pending topic
 * @param {Array} revisionPlan - Array of revision plan items
 * @param {Date} [currentDate] - Current date (defaults to today)
 * @returns {Object|null} - Selected topic or null if no topics available
 */
export const selectTopic = (revisionPlan, currentDate = new Date()) => {
  // Handle edge cases
  if (!Array.isArray(revisionPlan) || revisionPlan.length === 0) {
    return null;
  }

  // First try to get topic for current date
  const currentTopic = getCurrentTopic(revisionPlan, currentDate);
  if (currentTopic) {
    return currentTopic;
  }

  // Fallback to first pending topic
  const pendingTopic = getFirstPendingTopic(revisionPlan);
  return pendingTopic;
};

/**
 * Utility function to check if a topic is scheduled for today
 * @param {Object} topic - Topic object with date property
 * @param {Date} [currentDate] - Current date (defaults to today)
 * @returns {boolean} - True if topic is scheduled for today
 */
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

/**
 * Utility function to get all pending topics from revision plan
 * @param {Array} revisionPlan - Array of revision plan items
 * @returns {Array} - Array of pending topics
 */
export const getPendingTopics = (revisionPlan) => {
  if (!Array.isArray(revisionPlan)) {
    return [];
  }

  return revisionPlan.filter(item => !item.completed);
};

/**
 * Utility function to get all completed topics from revision plan
 * @param {Array} revisionPlan - Array of revision plan items
 * @returns {Array} - Array of completed topics
 */
export const getCompletedTopics = (revisionPlan) => {
  if (!Array.isArray(revisionPlan)) {
    return [];
  }

  return revisionPlan.filter(item => item.completed === true);
};

/**
 * Topic selection service object containing all topic selection functions
 * This can be imported as a single object if preferred
 */
export const topicSelectionService = {
  getCurrentTopic,
  getFirstPendingTopic,
  selectTopic,
  isTopicForToday,
  getPendingTopics,
  getCompletedTopics,
};

export default topicSelectionService;