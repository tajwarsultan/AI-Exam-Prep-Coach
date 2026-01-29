import PropTypes from 'prop-types';
import { useCallback, useMemo } from 'react';
import { HiLightningBolt } from 'react-icons/hi';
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
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="space-y-4">
          <label
            htmlFor="syllabus"
            className="block text-sm font-bold text-surface-900 dark:text-surface-100 uppercase tracking-wider"
          >
            Syllabus Content <span className="text-primary-500">*</span>
          </label>
          <div className="relative group">
            <textarea
              id="syllabus"
              name="syllabus"
              value={syllabus}
              onChange={handleSyllabusChange}
              placeholder="Paste your syllabus, topic list, or course objectives here..."
              rows={8}
              className={`
                input-field resize-none text-base sm:text-lg
                ${showSyllabusError ? 'border-red-400 ring-4 ring-red-400/10' : ''}
              `}
              disabled={isLoading}
            />
            <div className="absolute right-3 bottom-3 text-xs text-surface-400 pointer-events-none bg-white/50 dark:bg-surface-900/50 backdrop-blur-sm px-2 py-1 rounded">
              markdown supported
            </div>
          </div>
          {showSyllabusError && (
            <p className="text-sm font-medium text-red-500 animate-fadeIn">Please enter your syllabus content to proceed.</p>
          )}
        </div>

        <div className="space-y-4">
          <label
            htmlFor="examDate"
            className="block text-sm font-bold text-surface-900 dark:text-surface-100 uppercase tracking-wider"
          >
            Target Exam Date <span className="text-primary-500">*</span>
          </label>
          <div className="relative group">
            <input
              type="date"
              id="examDate"
              name="examDate"
              value={examDate}
              onChange={handleExamDateChange}
              min={minDate}
              className={`
                input-field text-base sm:text-lg cursor-pointer
                ${showExamDateError ? 'border-red-400 ring-4 ring-red-400/10' : ''}
              `}
              disabled={isLoading}
            />
          </div>
          {showExamDateError && (
            <p className="text-sm font-medium text-red-500 animate-fadeIn">Please select a valid future date for your exam.</p>
          )}
        </div>

        <div className="pt-6">
          <button
            type="submit"
            disabled={!isFormValidState || isLoading}
            className={`btn-primary w-full py-5 text-lg shadow-xl ${!isFormValidState || isLoading ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
          >
            {isLoading ? (
              <>
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Crafting Your Plan...</span>
              </>
            ) : (
              <>
                <HiLightningBolt className="w-6 h-6" />
                <span>Generate My Revision Plan</span>
              </>
            )}
          </button>
          <p className="mt-4 text-center text-sm text-surface-500 dark:text-surface-400">
            {isFormValidState ? 'Your personalized plan will be ready in seconds.' : 'Please complete the form to unlock your study plan.'}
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