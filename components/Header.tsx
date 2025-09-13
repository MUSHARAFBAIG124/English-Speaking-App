import React from 'react';
import { LogoIcon, UserIcon, TrashIcon } from './icons';

interface HeaderProps {
  onClearChat: () => void;
}

const Header: React.FC<HeaderProps> = ({ onClearChat }) => {
  return (
    <header className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 flex justify-between items-center shadow-md shrink-0">
      <div className="flex items-center gap-3">
        <div className="bg-white/20 p-2 rounded-full">
          <LogoIcon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">LinguaChat</h1>
          <p className="text-xs opacity-80">English Practice with Gemini</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onClearChat}
          className="p-2 rounded-full hover:bg-white/20 transition-colors"
          title="Start New Session"
          aria-label="Clear chat and start new session"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
        <div className="w-10 h-10 bg-purple-400 rounded-full flex items-center justify-center font-bold text-lg border-2 border-white/50">
          <UserIcon className="w-6 h-6" />
        </div>
      </div>
    </header>
  );
};

export default Header;
