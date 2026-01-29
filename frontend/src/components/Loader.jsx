const Loader = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  return (
    <div className={`flex flex-col justify-center items-center gap-4 ${className}`}>
      <div className={`relative ${sizeClasses[size]}`}>
        <div className="absolute inset-0 rounded-full border-4 border-primary-500/20"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-primary-600 animate-spin"></div>
        <div className="absolute inset-2 rounded-full border-4 border-accent-500/20"></div>
        <div className="absolute inset-2 rounded-full border-4 border-b-accent-500 animate-spin-slow"></div>
      </div>
      <p className="text-sm font-semibold text-surface-500 animate-pulse">Initializing AI Study Coach...</p>
    </div>
  );
};

export default Loader;