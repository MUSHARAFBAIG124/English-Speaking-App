
import React from 'react';

const TypingIndicator: React.FC = () => {
  return (
    <div className="self-start flex items-center space-x-1 bg-white text-gray-800 py-2 px-4 rounded-2xl rounded-bl-lg shadow-sm border border-gray-200">
      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
    </div>
  );
};

export default TypingIndicator;
