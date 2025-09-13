
import React, { useState } from 'react';
import { SendIcon } from './icons';

interface InputAreaProps {
  onSend: (text: string) => void;
  disabled: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ onSend, disabled }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !disabled) {
      onSend(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your response..."
        disabled={disabled}
        className="flex-1 p-2.5 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition duration-200 text-sm disabled:bg-gray-100"
      />
      <button
        type="submit"
        disabled={disabled}
        className="w-10 h-10 flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full transition-transform duration-200 transform hover:scale-110 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed"
      >
        <SendIcon className="w-5 h-5" />
      </button>
    </form>
  );
};

export default InputArea;
