export const validateSyllabus = (syllabus) => {
  if (typeof syllabus !== 'string') {
    return false;
  }
  return syllabus.trim().length > 0;
};

export const validateExamDate = (examDate) => {
  if (!examDate) {
    return false;
  }
  
  const selectedDate = new Date(examDate);
  const today = new Date();
  
  today.setHours(0, 0, 0, 0);
  selectedDate.setHours(0, 0, 0, 0);
  
  return !isNaN(selectedDate.getTime()) && selectedDate > today;
};

export const isFormValid = (syllabus, examDate) => {
  return validateSyllabus(syllabus) && validateExamDate(examDate);
};