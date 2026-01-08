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
    <div className="w-full max-w-2xl mx-auto p-6 sm:p-8 bg-transparent">
      <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
        <div className="space-y-3">
          <label 
            htmlFor="syllabus" 
            className="block text-sm font-semibold text-gray-800"
          >
            Syllabus Content *
          </label>
          <div className="relative">
            <textarea
              id="syllabus"
              name="syllabus"
              value={syllabus}
              onChange={handleSyllabusChange}
              placeholder="Enter your syllabus content, topics, or course outline..."
              rows={6}
              className={`
                w-full px-4 py-3 border-2 rounded-xl shadow-sm resize-vertical
                focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
                transition-all duration-300 text-sm sm:text-base bg-white/70 backdrop-blur-sm
                placeholder:text-gray-400
                ${showSyllabusError 
                  ? 'border-red-300 bg-red-50/70' 
                  : 'border-gray-200 hover:border-gray-300'
                }
              `}
              disabled={isLoading}
              aria-describedby={showSyllabusError ? "syllabus-error" : undefined}
              aria-invalid={showSyllabusError}
            />
            <div className="absolute top-3 right-3">
              <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-60"></div>
            </div>
          </div>
          {showSyllabusError && (
            <div className="flex items-center space-x-2 text-red-600 bg-red-50/80 backdrop-blur-sm rounded-lg p-3">
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p className="text-sm font-medium">Please enter your syllabus content</p>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <label 
            htmlFor="examDate" 
            className="block text-sm font-semibold text-gray-800"
          >
            Exam Date *
          </label>
          <div className="relative">
            <input
              type="date"
              id="examDate"
              name="examDate"
              value={examDate}
              onChange={handleExamDateChange}
              min={minDate}
              className={`
                w-full px-4 py-3 border-2 rounded-xl shadow-sm text-sm sm:text-base
                focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
                transition-all duration-300 bg-white/70 backdrop-blur-sm cursor-pointer
                ${showExamDateError 
                  ? 'border-red-300 bg-red-50/70' 
                  : 'border-gray-200 hover:border-gray-300'
                }
              `}
              disabled={isLoading}
              aria-describedby={showExamDateError ? "examDate-error" : undefined}
              aria-invalid={showExamDateError}
              onClick={(e) => e.target.showPicker && e.target.showPicker()}
            />
            <div className="absolute top-1/2 right-3 transform -translate-y-1/2 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          {showExamDateError && (
            <div className="flex items-center space-x-2 text-red-600 bg-red-50/80 backdrop-blur-sm rounded-lg p-3">
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p className="text-sm font-medium">Please select a future exam date</p>
            </div>
          )}
        </div>

        <div className="pt-4 sm:pt-6">
          <button
            type="submit"
            disabled={!isFormValidState || isLoading}
            className={`
              w-full py-4 px-6 rounded-xl font-semibold text-white text-base sm:text-lg
              transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-offset-2
              touch-manipulation relative overflow-hidden group
              ${isFormValidState && !isLoading
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:ring-blue-500/50 cursor-pointer shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]'
                : 'bg-gray-400 cursor-not-allowed shadow-sm'
              }
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <span className="relative z-10">
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  Generating Plan...
                </span>
              ) : (
                'Generate Revision Plan'
              )}
            </span>
          </button>
          <p className="mt-3 text-sm text-gray-500 text-center">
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