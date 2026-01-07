// validation.js - utility functions for input validation

/**
 * Validates syllabus content - checks if it's non-empty after trimming whitespace
 * @param {string} syllabus - The syllabus content to validate
 * @returns {boolean} - True if syllabus is valid (non-empty), false otherwise
 */
export const validateSyllabus = (syllabus) => {
  if (typeof syllabus !== 'string') {
    return false;
  }
  return syllabus.trim().length > 0;
};

/**
 * Validates exam date - checks if it's a future date
 * @param {string} examDate - The exam date to validate (ISO date string)
 * @returns {boolean} - True if exam date is in the future, false otherwise
 */
export const validateExamDate = (examDate) => {
  if (!examDate) {
    return false;
  }
  
  const selectedDate = new Date(examDate);
  const today = new Date();
  
  // Reset time to start of day for accurate comparison
  today.setHours(0, 0, 0, 0);
  selectedDate.setHours(0, 0, 0, 0);
  
  // Check if the date is valid and in the future
  return !isNaN(selectedDate.getTime()) && selectedDate > today;
};

/**
 * Validates the entire form by combining syllabus and exam date validation
 * @param {string} syllabus - The syllabus content to validate
 * @param {string} examDate - The exam date to validate
 * @returns {boolean} - True if both syllabus and exam date are valid, false otherwise
 */
export const isFormValid = (syllabus, examDate) => {
  return validateSyllabus(syllabus) && validateExamDate(examDate);
};