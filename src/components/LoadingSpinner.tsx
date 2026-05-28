import React from 'react';

interface LoadingSpinnerProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function LoadingSpinner({ message = "Loading...", size = 'md' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex items-center justify-center h-full min-h-[200px]">
      <div className="flex flex-col items-center space-y-4">
        <div 
          className={`${sizeClasses[size]} border-4 border-primary border-t-transparent rounded-full animate-spin`}
          role="status"
          aria-label={message}
        />
        <p className="text-muted-foreground text-sm">{message}</p>
      </div>
    </div>
  );
}

export default LoadingSpinner;
