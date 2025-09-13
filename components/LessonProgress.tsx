
import React from 'react';

interface LessonProgressProps {
  current: number;
  total: number;
}

const LessonProgress: React.FC<LessonProgressProps> = ({ current, total }) => {
  const percentage = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="px-4 py-2 bg-gray-50 border-b border-gray-200 shrink-0">
      <div className="flex justify-between items-center text-xs text-gray-600 mb-1">
        <span>Lesson Progress</span>
        <span className="font-semibold">{current} / {total}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-1.5">
        <div
          className="bg-gradient-to-r from-blue-400 to-purple-500 h-1.5 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default LessonProgress;
