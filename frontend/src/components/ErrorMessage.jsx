import { HiExclamationCircle, HiExclamation, HiInformationCircle, HiX } from 'react-icons/hi';

const ErrorMessage = ({
  message,
  type = 'error',
  className = '',
  onDismiss = null
}) => {
  if (!message) return null;

  const themes = {
    error: {
      bg: 'bg-red-50/80 dark:bg-red-950/20',
      border: 'border-red-200 dark:border-red-800/50',
      text: 'text-red-800 dark:text-red-300',
      icon: <HiExclamationCircle className="w-5 h-5 text-red-500" />
    },
    warning: {
      bg: 'bg-yellow-50/80 dark:bg-yellow-950/20',
      border: 'border-yellow-200 dark:border-yellow-800/50',
      text: 'text-yellow-800 dark:text-yellow-300',
      icon: <HiExclamation className="w-5 h-5 text-yellow-500" />
    },
    info: {
      bg: 'bg-primary-50/80 dark:bg-primary-950/20',
      border: 'border-primary-200 dark:border-primary-800/50',
      text: 'text-primary-800 dark:text-primary-300',
      icon: <HiInformationCircle className="w-5 h-5 text-primary-500" />
    }
  };

  const theme = themes[type] || themes.error;

  return (
    <div
      className={`glass border rounded-[10px] p-4 flex items-start gap-4 shadow-xl ${theme.bg} ${theme.border} ${className} animate-slideIn`}
      role="alert"
    >
      <div className="flex-shrink-0 mt-0.5">
        {theme.icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-bold leading-relaxed ${theme.text}`}>{message}</p>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="flex-shrink-0 text-surface-400 hover:text-surface-900 dark:hover:text-white transition-all p-1.5 rounded-[10px] hover:bg-white/40 dark:hover:bg-white/10"
          aria-label="Dismiss"
        >
          <HiX className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;