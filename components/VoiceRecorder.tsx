
import React from 'react';
import { MicrophoneIcon, StopIcon } from './icons';

interface VoiceRecorderProps {
  isRecording: boolean;
  onStart: () => void;
  onStop: () => void;
}

const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ isRecording, onStart, onStop }) => {
  const handleClick = () => {
    if (isRecording) {
      onStop();
    } else {
      onStart();
    }
  };

  const buttonClasses = `w-full flex items-center justify-center gap-2 px-4 py-2.5 mb-3 text-white font-semibold rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2`;
  const recordingClasses = `bg-gradient-to-r from-red-500 to-pink-500 focus:ring-red-400 animate-pulse`;
  const idleClasses = `bg-gradient-to-r from-blue-500 to-purple-600 focus:ring-blue-400`;

  return (
    <button onClick={handleClick} className={`${buttonClasses} ${isRecording ? recordingClasses : idleClasses}`}>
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
