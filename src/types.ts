export type Role = 'user' | 'model';

export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Message {
  id: string;
  role: Role;
  text: string;
  report?: PracticeReport;
}

export interface Scenario {
  key: string;
  title: string;
  emoji: string;
  prompt: string;
  systemInstruction: string;
}

export interface Correction {
  original: string;
  corrected: string;
  explanation?: string;
}

export interface PronunciationFeedback {
  word: string;
  feedback: string;
}

export interface PracticeReport {
  summary: string;
  corrections: Correction[];
  suggestions: string[];
  pronunciation: PronunciationFeedback[];
}
