import PropTypes from 'prop-types';
import { useCallback, useMemo } from 'react';
import { isFormValid, validateExamDate, validateSyllabus } from '../utils/validation';

const SyllabusInput = ({
  syllabus,
  examDate,
  onSyllabusChange,
  onExamDateChange,
  onSubmit,
  isLoading = false,
}) => {
  const isSyllabusValid = useMemo(() => validateSyllabus(syllabus), [syllabus]);
  const isExamDateValid = useMemo(() => validateExamDate(examDate), [examDate]);
  const isFormValidState = useMemo(() => isFormValid(syllabus, examDate), [syllabus, examDate]);

  const showSyllabusError = syllabus.length > 0 && !isSyllabusValid;
  const showExamDateError = examDate.length > 0 && !isExamDateValid;

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (isFormValidState && !isLoading) {
      onSubmit();
    }
  }, [isFormValidState, isLoading, onSubmit]);

  const handleSyllabusChange = useCallback((e) => {
    onSyllabusChange(e.target.value);
  }, [onSyllabusChange]);

  const handleExamDateChange = useCallback((e) => {
    onExamDateChange(e.target.value);
  }, [onExamDateChange]);

  const minDate = useMemo(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-6 bg-white rounded-lg shadow-md">
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div className="space-y-2">
          <label 
            htmlFor="syllabus" 
            className="block text-sm font-medium text-gray-700"
          >
            Syllabus Content *
          </label>
          <textarea
            id="syllabus"
            name="syllabus"
            value={syllabus}
            onChange={handleSyllabusChange}
            placeholder="Enter your syllabus content, topics, or course outline..."
            rows={6}
            className={`
              w-full px-3 py-2 border rounded-md shadow-sm resize-vertical
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              transition-colors duration-200 text-sm sm:text-base
              ${showSyllabusError 
                ? 'border-red-300 bg-red-50' 
                : 'border-gray-300 hover:border-gray-400'
              }
            `}
            disabled={isLoading}
            aria-describedby={showSyllabusError ? "syllabus-error" : undefined}
            aria-invalid={showSyllabusError}
          />
          {showSyllabusError && (
            <p 
              id="syllabus-error" 
              className="text-sm text-red-600 flex items-center"
              role="alert"
            >
              <svg 
                className="w-4 h-4 mr-1 flex-shrink-0" 
                fill="currentColor" 
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path 
                  fillRule="evenodd" 
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" 
                  clipRule="evenodd" 
                />
              </svg>
              Please enter your syllabus content
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label 
            htmlFor="examDate" 
            className="block text-sm font-medium text-gray-700"
          >
            Exam Date *
          </label>
          <input
            type="date"
            id="examDate"
            name="examDate"
            value={examDate}
            onChange={handleExamDateChange}
            min={minDate}
            className={`
              w-full px-3 py-2 border rounded-md shadow-sm text-sm sm:text-base
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
              transition-colors duration-200
              ${showExamDateError 
                ? 'border-red-300 bg-red-50' 
                : 'border-gray-300 hover:border-gray-400'
              }
            `}
            disabled={isLoading}
            aria-describedby={showExamDateError ? "examDate-error" : undefined}
            aria-invalid={showExamDateError}
          />
          {showExamDateError && (
            <p 
              id="examDate-error" 
              className="text-sm text-red-600 flex items-center"
              role="alert"
            >
              <svg 
                className="w-4 h-4 mr-1 flex-shrink-0" 
                fill="currentColor" 
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path 
                  fillRule="evenodd" 
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" 
                  clipRule="evenodd" 
                />
              </svg>
              Please select a future exam date
            </p>
          )}
        </div>

        <div className="pt-2 sm:pt-4">
          <button
            type="submit"
            disabled={!isFormValidState || isLoading}
            className={`
              w-full py-3 px-4 rounded-md font-medium text-white text-sm sm:text-base
              transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2
              touch-manipulation
              ${isFormValidState && !isLoading
                ? 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 cursor-pointer transform hover:scale-[1.02] active:scale-[0.98]'
                : 'bg-gray-400 cursor-not-allowed'
              }
            `}
            aria-describedby="submit-help"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg 
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle 
                    className="opacity-25" 
                    cx="12" 
                    cy="12" 
                    r="10" 
                    stroke="currentColor" 
                    strokeWidth="4"
                  />
                  <path 
                    className="opacity-75" 
                    fill="currentColor" 
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Generating Plan...
              </span>
            ) : (
              'Generate Revision Plan'
            )}
          </button>
          <p 
            id="submit-help" 
            className="mt-2 text-xs text-gray-500 text-center"
          >
            {!isFormValidState 
              ? 'Please fill in all required fields to continue'
              : 'Click to generate your personalized study plan'
            }
          </p>
        </div>
      </form>
    </div>
  );
};

SyllabusInput.propTypes = {
  syllabus: PropTypes.string.isRequired,
  examDate: PropTypes.string.isRequired,
  onSyllabusChange: PropTypes.func.isRequired,
  onExamDateChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};

export default SyllabusInput;