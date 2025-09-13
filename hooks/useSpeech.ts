
import { useState, useEffect, useRef, useCallback } from 'react';

// Add type definitions for the Web Speech API to fix TypeScript errors.
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionResultList {
  [index: number]: SpeechRecognitionResult;
  length: number;
  item: (index: number) => SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  [index: number]: SpeechRecognitionAlternative;
  length: number;
  isFinal: boolean;
  item: (index: number) => SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

interface UseSpeechProps {
  onTranscript: (transcript: string) => void;
  onError: (error: string) => void;
}

export const useSpeech = ({ onTranscript, onError }: UseSpeechProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const isSpeechRecognitionSupported = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
  const isSpeechSynthesisSupported = 'speechSynthesis' in window;

  useEffect(() => {
    if (!isSpeechRecognitionSupported) {
      console.warn('Speech recognition not supported');
      return;
    }

    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.trim();
      if (transcript) {
        onTranscript(transcript);
      }
    };
    
    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error, event.message);
      let errorMessage = `An unknown speech error occurred: ${event.error}.`;
      if (event.error === 'not-allowed') {
        errorMessage = 'Microphone access was denied. Please allow microphone access in your browser settings to use this feature.';
      } else if (event.error === 'no-speech') {
        errorMessage = "Sorry, I didn't catch that. Please try speaking again.";
      } else if (event.error === 'audio-capture') {
        errorMessage = "There was a problem with your microphone. Please check if it's connected and working correctly.";
      }
      onError(errorMessage);
      setIsRecording(false);
    };
    
    recognition.onend = () => {
      setIsRecording(false);
    };

    recognitionRef.current = recognition;
  }, [onTranscript, isSpeechRecognitionSupported, onError]);

  const startRecording = useCallback(() => {
    if (recognitionRef.current && !isRecording) {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (e) {
        console.error("Error starting recognition:", e);
        if (e instanceof Error) {
            onError(`Could not start voice recording: ${e.message}`);
        }
      }
    }
  }, [isRecording, onError]);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current && isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  }, [isRecording]);

  const speak = useCallback((text: string) => {
    if (!isSpeechSynthesisSupported) {
      // This case is rare, but good to handle.
      // An alert is acceptable here as it's a fundamental browser limitation.
      alert('Text-to-speech is not supported in your browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  }, [isSpeechSynthesisSupported]);

  return {
    isRecording,
    startRecording,
    stopRecording,
    speak,
    isSpeechRecognitionSupported,
    isSpeechSynthesisSupported,
  };
};
