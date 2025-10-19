
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white/50 rounded-lg">
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-lg font-semibold text-slate-700">Generating clinical notes with Gemini...</p>
        <p className="text-slate-500">This may take a moment.</p>
    </div>
  );
};

export default LoadingSpinner;
