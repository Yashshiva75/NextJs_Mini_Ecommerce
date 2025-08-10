// components/ui/LoadingSpinner.js
import React from 'react';

const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizeClasses[size]} border-4 border-gray-200 border-t-4 border-t-blue-600 rounded-full animate-spin`}
      />
    </div>
  );
};

// Loading overlay component
export const LoadingOverlay = ({ children, isLoading, message = 'Loading...' }) => {
  return (
    <div className="relative">
      {children}
      {isLoading && (
        <div className="absolute inset-0 bg-white bg-opacity-75 flex flex-col items-center justify-center z-10">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600 font-medium">{message}</p>
        </div>
      )}
    </div>
  );
};

// Loading page component
export const LoadingPage = ({ message = 'Loading...' }) => {
  return (
    <div className="min-h-96 flex flex-col items-center justify-center">
      <LoadingSpinner size="xl" />
      <p className="mt-4 text-xl text-gray-600 font-medium">{message}</p>
    </div>
  );
};

// Loading button component
export const LoadingButton = ({ isLoading, children, disabled, className = '', ...props }) => {
  return (
    <button
      disabled={disabled || isLoading}
      className={`flex items-center justify-center ${className} ${
        isLoading || disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
      {...props}
    >
      {isLoading && <LoadingSpinner size="sm" className="mr-2" />}
      {children}
    </button>
  );
};

export default LoadingSpinner;