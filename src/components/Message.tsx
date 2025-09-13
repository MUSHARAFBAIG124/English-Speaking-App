import React from 'react';
import type { Message } from '../types';
import { VolumeIcon } from './icons';
import PracticeReport from './PracticeReport';

interface MessageBubbleProps {
  message: Message;
  onSpeak: (text: string) => void;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, onSpeak }) => {
  if (message.report) {
    return <PracticeReport report={message.report} onSpeak={onSpeak} />;
  }

  const isUser = message.role === 'user';
  const isEmptyModelMessage = !isUser && !message.text.trim();

  // Do not render empty model messages (used for streaming placeholders)
  if (isEmptyModelMessage) {
    return null;
  }

  const baseClasses = 'max-w-[85%] py-2 px-4 rounded-2xl shadow-sm transition-all animate-fade-in-up';
  const userClasses = 'bg-blue-500 text-white self-end rounded-br-lg';
  const modelClasses = 'bg-white text-gray-800 self-start rounded-bl-lg border border-gray-200';

  return (
    <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
      <div className={`${baseClasses} ${isUser ? userClasses : modelClasses}`}>
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
        {!isUser && message.text && (
          <div className="mt-2 pt-2 border-t border-gray-200/50">
            <button
              onClick={() => onSpeak(message.text)}
              className="flex items-center gap-2 text-xs text-gray-500 hover:text-blue-500 transition-colors"
              aria-label="Listen to response"
            >
              <VolumeIcon className="w-4 h-4" />
              Listen to response
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
