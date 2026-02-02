const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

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
      const errorMessage = errorData.error?.message || errorData.error || `HTTP ${response.status}: ${response.statusText}`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data;

  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Unable to connect to server. Please check your internet connection.');
    }

    if (error.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.');
    }

    if (error.message.includes('JSON')) {
      throw new Error('Received invalid response from server. Please try again.');
    }

    throw error;
  }
};

export const generatePlan = async (syllabus, examDate, language = 'English', planStartDate = null) => {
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

  const dateConstraints = planStartDate
    ? `Start date: ${planStartDate}. Exam date: ${examDate}.`
    : `Exam date: ${examDate}.`;

  const requestBody = {
    topic: syllabus.trim(),
    audience: 'student',
    length: 'comprehensive',
    constraints: `${dateConstraints} Create a structured revision plan with chronological timeline covering all topics between these dates. Respond in ${language}.`,
    language
  };

  try {
    const response = await apiRequest('/generate-plan', {
      method: 'POST',
      body: JSON.stringify(requestBody),
    });

    if (!response.success) {
      throw new Error(response.error?.message || 'Failed to generate revision plan');
    }

    if (!response.data) {
      throw new Error('Invalid response format: missing plan data');
    }

    return {
      success: true,
      data: {
        plan: response.data.steps || [],
        timeline: response.data.timeline || '',
        resources: response.data.resources || [],
        study_tips: response.data.study_tips || []
      }
    };

  } catch (error) {
    throw new Error(`Plan generation failed: ${error.message}`);
  }
};

export const explainTopic = async (topic, audience = 'student', type = 'concise', language = 'English') => {
  if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
    throw new Error('Topic is required and cannot be empty');
  }

  const requestBody = {
    topic: topic.trim(),
    audience: audience,
    type: type,
    language
  };

  try {
    const response = await apiRequest('/explain-topic', {
      method: 'POST',
      body: JSON.stringify({
        ...requestBody,
        topic: `${topic.trim()} (Respond in ${language})`
      }),
    });

    if (!response.success) {
      throw new Error(response.error?.message || 'Failed to get topic explanation');
    }

    if (!response.data) {
      throw new Error('Invalid response format: missing explanation data');
    }

    return response;

  } catch (error) {
    throw new Error(`Topic explanation failed: ${error.message}`);
  }
};

export const getTodaysFocus = async (syllabusId, date = null, language = 'English') => {
  if (!syllabusId) {
    throw new Error('Syllabus ID is required');
  }

  const requestBody = {
    syllabusId: syllabusId,
    date: date || new Date().toISOString().split('T')[0],
    language
  };

  try {
    const response = await apiRequest('/exam/today-focus', {
      method: 'POST',
      body: JSON.stringify({
        ...requestBody,
        instructions: `Respond in ${language}`
      }),
    });

    if (!response.success) {
      throw new Error(response.error?.message || 'Failed to get today\'s focus');
    }

    return response;

  } catch (error) {
    throw new Error(`Today's focus failed: ${error.message}`);
  }
};

export const chatExplain = async (topic, syllabusId = null, audience = 'student', variation = 'different', language = 'English') => {
  if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
    throw new Error('Topic is required and cannot be empty');
  }

  const requestBody = {
    topic: topic.trim(),
    syllabusId: syllabusId,
    audience: audience,
    variation: variation,
    language
  };

  try {
    const response = await apiRequest('/exam/chat-explain', {
      method: 'POST',
      body: JSON.stringify({
        ...requestBody,
        topic: `${topic.trim()} (Respond in ${language})`
      }),
    });

    if (!response.success) {
      throw new Error(response.error?.message || 'Failed to get explanation');
    }

    return response;

  } catch (error) {
    throw new Error(`Chat explanation failed: ${error.message}`);
  }
};

export const generateMockExam = async (config, syllabusText, language = 'English') => {
  try {
    const response = await apiRequest('/mock-exam/generate', {
      method: 'POST',
      body: JSON.stringify({
        ...config,
        syllabusText: `${syllabusText} (Note: Generate questions and answers in ${language})`,
        language
      }),
    });
    return response;
  } catch (error) {
    throw new Error(`Mock exam generation failed: ${error.message}`);
  }
};

export const uploadSyllabus = async (syllabusText, examDate) => {
  if (!syllabusText || typeof syllabusText !== 'string' || syllabusText.trim().length === 0) {
    throw new Error('Syllabus content is required');
  }

  if (!examDate) {
    throw new Error('Exam date is required');
  }

  const requestBody = {
    text: syllabusText.trim(),
    examDate: examDate
  };

  try {
    const response = await apiRequest('/syllabi', {
      method: 'POST',
      body: JSON.stringify(requestBody),
    });

    if (!response.success) {
      throw new Error(response.error?.message || 'Failed to upload syllabus');
    }

    return response;

  } catch (error) {
    throw new Error(`Syllabus upload failed: ${error.message}`);
  }
};

export const getSyllabus = async (syllabusId) => {
  if (!syllabusId) {
    throw new Error('Syllabus ID is required');
  }

  try {
    const response = await apiRequest(`/syllabi/${syllabusId}`);

    if (!response.success) {
      throw new Error(response.error?.message || 'Failed to get syllabus');
    }

    return response;

  } catch (error) {
    throw new Error(`Get syllabus failed: ${error.message}`);
  }
};

export const listSyllabi = async () => {
  try {
    const response = await apiRequest('/syllabi');

    if (!response.success) {
      throw new Error(response.error?.message || 'Failed to list syllabi');
    }

    return response;

  } catch (error) {
    throw new Error(`List syllabi failed: ${error.message}`);
  }
};

export const generateAdaptivePlan = async (originalPlan, completedTopics, remainingDays, examDate, language = 'English') => {
  if (!originalPlan || !Array.isArray(originalPlan)) {
    throw new Error('Original plan is required and must be an array');
  }

  if (!examDate) {
    throw new Error('Exam date is required');
  }

  // Calculate remaining topics
  const remainingTopics = originalPlan.filter((topic, index) => !completedTopics[index]);

  const requestBody = {
    topic: `Remaining topics: ${remainingTopics.map(t => t.title).join(', ')}`,
    audience: 'student',
    length: 'adaptive',
    constraints: `Exam date: ${examDate}. Remaining days: ${remainingDays}. Need to reschedule ${remainingTopics.length} remaining topics. Respond in ${language}.`,
    language
  };

  try {
    const response = await apiRequest('/generate-plan', {
      method: 'POST',
      body: JSON.stringify(requestBody),
    });

    if (!response.success) {
      throw new Error(response.error?.message || 'Failed to generate adaptive revision plan');
    }

    if (!response.data) {
      throw new Error('Invalid response format: missing plan data');
    }

    return {
      success: true,
      data: {
        plan: response.data.steps || [],
        timeline: response.data.timeline || '',
        resources: response.data.resources || [],
        study_tips: response.data.study_tips || []
      }
    };

  } catch (error) {
    throw new Error(`Adaptive plan generation failed: ${error.message}`);
  }
};

export const apiService = {
  generatePlan,
  generateAdaptivePlan,
  explainTopic,
  getTodaysFocus,
  chatExplain,
  generateMockExam,
  uploadSyllabus,
  getSyllabus,
  listSyllabi,
};

export default apiService;