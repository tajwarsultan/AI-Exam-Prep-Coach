// ErrorMessage component - displays error messages
const ErrorMessage = ({ 
  message, 
  type = 'error', 
  className = '',
  onDismiss = null 
}) => {
  if (!message) return null;

  const typeClasses = {
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800'
  };

  const iconClasses = {
    error: '⚠️',
    warning: '⚠️',
    info: 'ℹ️'
  };

  return (
    <div 
      className={`border rounded-lg p-4 flex items-start gap-3 ${typeClasses[type]} ${className}`}
      role="alert"
    >
      <span className="text-lg flex-shrink-0" aria-hidden="true">
        {iconClasses[type]}
      </span>
      <div className="flex-1">
        <p className="text-sm font-medium">{message}</p>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Dismiss error"
        >
          <span className="text-lg">×</span>
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;