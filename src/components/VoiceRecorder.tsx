import React from 'react';
import { MicrophoneIcon, StopIcon } from './icons';

interface VoiceRecorderProps {
  isRecording: boolean;
  onStart: () => void;
  onStop: () => void;
  disabled?: boolean;
}

const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ isRecording, onStart, onStop, disabled }) => {
  const handleClick = () => {
    if (disabled) return;
    if (isRecording) {
      onStop();
    } else {
      onStart();
    }
  };

  const baseClasses = `w-full flex items-center justify-center gap-2 px-4 py-2.5 mb-3 text-white font-semibold rounded-lg shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2`;
  const recordingClasses = `bg-gradient-to-r from-red-500 to-pink-500 focus:ring-red-400 animate-pulse`;
  const idleClasses = `bg-gradient-to-r from-blue-500 to-purple-600 focus:ring-blue-400 transform hover:scale-105`;
  const disabledClasses = `bg-gray-400 cursor-not-allowed opacity-70`;

  return (
    <button 
      onClick={handleClick} 
      className={`${baseClasses} ${disabled ? disabledClasses : (isRecording ? recordingClasses : idleClasses)}`}
      disabled={disabled}
      aria-label={isRecording ? 'Stop recording' : 'Press to Speak'}
    >
      {isRecording ? (
        <>
          <StopIcon className="w-5 h-5" />
          <span>Recording...</span>
        </>
      ) : (
        <>
          <MicrophoneIcon className="w-5 h-5" />
          <span>Press to Speak</span>
        </>
      )}
    </button>
  );
};

export default VoiceRecorder;
