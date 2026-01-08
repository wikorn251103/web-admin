import React from 'react';

interface LoadingSpinnerProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  message = 'กำลังโหลด...', 
  size = 'md' 
}) => {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  return (
    <div className="text-center py-12">
      <div className={`animate-spin rounded-full border-b-4 border-purple-600 mx-auto mb-4 ${sizeClasses[size]}`}></div>
      <p className="text-gray-600 text-lg">{message}</p>
    </div>
  );
};