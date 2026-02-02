import PropTypes from 'prop-types';
import { useCallback, useMemo } from 'react';
import { HiLightningBolt } from 'react-icons/hi';
import { isFormValid, validateExamDate, validateSyllabus } from '../utils/validation';
import { Button, TextArea, Input, DateRangePicker } from './ui';

const SyllabusInput = ({
  syllabus,
  examDate,
  planStartDate,
  onSyllabusChange,
  onExamDateChange,
  onPlanStartDateChange,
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

  const dateRange = useMemo(() => ({
    from: planStartDate ? new Date(planStartDate) : new Date(),
    to: examDate ? new Date(examDate) : undefined
  }), [planStartDate, examDate]);

  const handleRangeChange = useCallback((range) => {
    if (range?.from) {
      onPlanStartDateChange(range.from.toISOString().split('T')[0]);
    }
    if (range?.to) {
      onExamDateChange(range.to.toISOString().split('T')[0]);
    }
  }, [onPlanStartDateChange, onExamDateChange]);

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-12">
        <div className="relative group">
          <TextArea
            label="Strategic Payload (Syllabus Content)"
            id="syllabus"
            name="syllabus"
            value={syllabus}
            onChange={handleSyllabusChange}
            placeholder="Paste your syllabus, topic list, or course objectives here..."
            disabled={isLoading}
            className={showSyllabusError ? 'border-red-400 focus:ring-red-400/10' : ''}
          />
          <div className="absolute right-4 bottom-4 text-[9px] font-black uppercase tracking-widest text-surface-400 pointer-events-none opacity-50">
            AI Context Optimized
          </div>
          {showSyllabusError && (
            <p className="mt-3 text-xs font-bold text-red-500 animate-fadeIn">Incomplete syllabus data.</p>
          )}
        </div>

        <div className="relative group p-10 rounded-[10px] bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/5 shadow-2xl backdrop-blur-3xl transition-all duration-500 hover:border-primary-500/20">
          <DateRangePicker
            label="Tactical Operational Window"
            range={dateRange}
            onChange={handleRangeChange}
            disabled={isLoading}
          />

          {showExamDateError && (
            <div className="mt-6 flex items-center gap-3 p-4 rounded-[10px] bg-red-500/10 border border-red-500/20 text-red-500 animate-fadeIn">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <p className="text-[10px] font-black uppercase tracking-widest leading-none">Temporal Error: Invalid Mission Timeline</p>
            </div>
          )}

          <div className="absolute -top-3 -right-3 text-[8px] font-black uppercase tracking-widest text-white px-4 py-2 bg-primary-500 rounded-full shadow-lg shadow-primary-500/40">
            Range Configured
          </div>
        </div>

        <div className="pt-4 flex flex-col items-center gap-6">
          <Button
            variant="primary"
            type="submit"
            size="lg"
            isLoading={isLoading}
            disabled={!isFormValidState}
            className="w-full !rounded-[10px] shadow-2xl shadow-primary-500/20"
          >
            <div className="flex items-center justify-center gap-3">
              <HiLightningBolt className="w-6 h-6" />
              <span>Initialize AI Strategy Generation</span>
            </div>
          </Button>

          <div className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.2em] text-surface-500">
            <div className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
            {isFormValidState ? 'System Ready' : 'Awaiting Input Parameters'}
          </div>
        </div>
      </form>
    </div>
  );
};


SyllabusInput.propTypes = {
  syllabus: PropTypes.string.isRequired,
  examDate: PropTypes.string.isRequired,
  planStartDate: PropTypes.string,
  onSyllabusChange: PropTypes.func.isRequired,
  onExamDateChange: PropTypes.func.isRequired,
  onPlanStartDateChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};

export default SyllabusInput;