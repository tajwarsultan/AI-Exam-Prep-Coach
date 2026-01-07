/**
 * API service functions for the AI Study Planner
 * Handles communication with the backend API endpoints
 */

// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

/**
 * Generic API request handler with error handling and response parsing
 * @param {string} endpoint - API endpoint path
 * @param {Object} options - Fetch options (method, headers, body, etc.)
 * @returns {Promise<Object>} - Parsed response data
 * @throws {Error} - Throws error with descriptive message for various failure scenarios
 */
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, defaultOptions);
    
    // Handle HTTP error status codes
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error || `HTTP ${response.status}: ${response.statusText}`;
      throw new Error(errorMessage);
    }

    // Parse and return response data
    const data = await response.json();
    return data;
    
  } catch (error) {
    // Handle network errors, timeout, and parsing errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Unable to connect. Please check your internet connection.');
    }
    
    if (error.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.');
    }
    
    if (error.message.includes('JSON')) {
      throw new Error('Received invalid response. Please try again.');
    }
    
    // Re-throw the error if it's already a descriptive error
    throw error;
  }
};

/**
 * Generate a revision plan based on syllabus content and exam date
 * @param {string} syllabus - The syllabus content to create a plan for
 * @param {string} examDate - The exam date in ISO format
 * @returns {Promise<Object>} - Response containing the generated revision plan
 * @throws {Error} - Throws error if request fails or validation fails
 */
export const generatePlan = async (syllabus, examDate) => {
  // Input validation
  if (!syllabus || typeof syllabus !== 'string' || syllabus.trim().length === 0) {
    throw new Error('Syllabus content is required and cannot be empty');
  }
  
  if (!examDate || typeof examDate !== 'string') {
    throw new Error('Exam date is required');
  }
  
  // Validate that exam date is in the future
  const examDateTime = new Date(examDate);
  const currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0); // Reset time to start of day for comparison
  
  if (examDateTime <= currentDate) {
    throw new Error('Exam date must be in the future');
  }

  const requestBody = {
    syllabus: syllabus.trim(),
    examDate: examDate,
  };

  try {
    const response = await apiRequest('/generate-plan', {
      method: 'POST',
      body: JSON.stringify(requestBody),
    });

    // Validate response structure
    if (!response.success) {
      throw new Error(response.error || 'Failed to generate revision plan');
    }

    if (!response.data || !Array.isArray(response.data.plan)) {
      throw new Error('Invalid response format: missing or invalid plan data');
    }

    return response;
    
  } catch (error) {
    // Add context to the error for better debugging
    throw new Error(`Plan generation failed: ${error.message}`);
  }
};

/**
 * Get AI explanation for a specific topic
 * @param {string} topic - The topic to explain
 * @param {string} type - Type of explanation: 'explain', 'simple', or 'example'
 * @returns {Promise<Object>} - Response containing the explanation
 * @throws {Error} - Throws error if request fails or validation fails
 */
export const explainTopic = async (topic, type) => {
  // Input validation
  if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
    throw new Error('Topic is required and cannot be empty');
  }
  
  const validTypes = ['explain', 'simple', 'example'];
  if (!type || !validTypes.includes(type)) {
    throw new Error(`Explanation type must be one of: ${validTypes.join(', ')}`);
  }

  const requestBody = {
    topic: topic.trim(),
    type: type,
  };

  try {
    const response = await apiRequest('/explain-topic', {
      method: 'POST',
      body: JSON.stringify(requestBody),
    });

    // Validate response structure
    if (!response.success) {
      throw new Error(response.error || 'Failed to get topic explanation');
    }

    if (!response.data || typeof response.data.explanation !== 'string') {
      throw new Error('Invalid response format: missing or invalid explanation data');
    }

    return response;
    
  } catch (error) {
    // Add context to the error for better debugging
    throw new Error(`Topic explanation failed: ${error.message}`);
  }
};

/**
 * API service object containing all API functions
 * This can be imported as a single object if preferred
 */
export const apiService = {
  generatePlan,
  explainTopic,
};

export default apiService;