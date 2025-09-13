
import React from 'react';
import type { Level } from '../types';

interface LevelSelectorProps {
  currentLevel: Level;
  onLevelChange: (level: Level) => void;
}

const levels: Level[] = ['Beginner', 'Intermediate', 'Advanced'];

const LevelSelector: React.FC<LevelSelectorProps> = ({ currentLevel, onLevelChange }) => {
  return (
    <div className="flex justify-center p-2 bg-gray-100 border-b border-gray-200 shrink-0">
      {levels.map((level) => (
        <button
          key={level}
          onClick={() => onLevelChange(level)}
          className={`px-4 py-1.5 text-sm font-semibold rounded-full mx-1 transition-all duration-300 ${
            currentLevel === level
              ? 'bg-blue-500 text-white shadow'
              : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          {level}
        </button>
      ))}
    </div>
  );
};

export default LevelSelector;
