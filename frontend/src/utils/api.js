const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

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
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error || `HTTP ${response.status}: ${response.statusText}`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data;
    
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Unable to connect. Please check your internet connection.');
    }
    
    if (error.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.');
    }
    
    if (error.message.includes('JSON')) {
      throw new Error('Received invalid response. Please try again.');
    }
    
    throw error;
  }
};

export const generatePlan = async (syllabus, examDate) => {
  if (!syllabus || typeof syllabus !== 'string' || syllabus.trim().length === 0) {
    throw new Error('Syllabus content is required and cannot be empty');
  }
  
  if (!examDate || typeof examDate !== 'string') {
    throw new Error('Exam date is required');
  }
  
  const examDateTime = new Date(examDate);
  const currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);
  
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

    if (!response.success) {
      throw new Error(response.error || 'Failed to generate revision plan');
    }

    if (!response.data || !Array.isArray(response.data.plan)) {
      throw new Error('Invalid response format: missing or invalid plan data');
    }

    return response;
    
  } catch (error) {
    throw new Error(`Plan generation failed: ${error.message}`);
  }
};

export const explainTopic = async (topic, type) => {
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

    if (!response.success) {
      throw new Error(response.error || 'Failed to get topic explanation');
    }

    if (!response.data || typeof response.data.explanation !== 'string') {
      throw new Error('Invalid response format: missing or invalid explanation data');
    }

    return response;
    
  } catch (error) {
    throw new Error(`Topic explanation failed: ${error.message}`);
  }
};

export const apiService = {
  generatePlan,
  explainTopic,
};

export default apiService;