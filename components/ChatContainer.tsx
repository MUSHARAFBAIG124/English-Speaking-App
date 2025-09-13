
import React, { useEffect, useRef } from 'react';
import type { Message } from '../types';
import MessageBubble from './Message';
import TypingIndicator from './TypingIndicator';

interface ChatContainerProps {
  messages: Message[];
  isLoading: boolean;
  onSpeak: (text: string) => void;
}

const ChatContainer: React.FC<ChatContainerProps> = ({ messages, isLoading, onSpeak }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
      <div className="flex flex-col gap-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} onSpeak={onSpeak} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={endOfMessagesRef} />
      </div>
    </div>
  );
};

export default ChatContainer;
