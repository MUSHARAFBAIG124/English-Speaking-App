import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GoogleGenAI, Chat, Type } from '@google/genai';
import type { Message, Level, Role, Scenario, PracticeReport } from './types';
import { scenarios } from './scenarios';
import { useSpeech } from './hooks/useSpeech';
import Header from './components/Header';
import LevelSelector from './components/LevelSelector';
import LessonProgress from './components/LessonProgress';
import ChatContainer from './components/ChatContainer';
import VoiceRecorder from './components/VoiceRecorder';
import InputArea from './components/InputArea';
import ScenarioSelector from './components/ScenarioSelector';
import { RestartIcon } from './components/icons';

const App: React.FC = () => {
  const [level, setLevel] = useState<Level>('Beginner');
  const [scenario, setScenario] = useState<Scenario>(scenarios[0]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [progress, setProgress] = useState({ current: 0, total: 5 });
  const [error, setError] = useState<string | null>(null);
  const [isLessonComplete, setIsLessonComplete] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);


  const aiRef = useRef<GoogleGenAI | null>(null);

  const getSystemInstruction = useCallback((currentLevel: Level, currentScenario: Scenario): string => {
    return `You are a friendly and encouraging English teacher named Lingua. Help the user practice their English speaking and writing skills at a ${currentLevel} level. Your current role is defined by the following scenario: "${currentScenario.systemInstruction}". Keep your responses concise, friendly, and clear, usually 1-3 sentences. Gently correct major grammatical mistakes. Get straight to the practice; do not ask how they are.`;
  }, []);

  const resetSession = useCallback(() => {
    setError(null);
    setIsLessonComplete(false);
    setMessages([{ id: 'init', role: 'model', text: scenario.prompt }]);
    setProgress({ current: 0, total: 5 });

    try {
      if (!aiRef.current) {
        aiRef.current = new GoogleGenAI({ apiKey: process.env.API_KEY });
      }
      const newChat = aiRef.current.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: getSystemInstruction(level, scenario),
          temperature: 0.7,
        },
      });
      setChatSession(newChat);
    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during initialization.';
        setError(errorMessage);
        setMessages(prev => [...prev, {id: 'error-init', role: 'model', text: `Initialization Error: ${errorMessage}`}]);
    }
  }, [level, scenario, getSystemInstruction]);

  useEffect(() => {
    resetSession();
  }, [resetSession]);
  
  const addMessage = useCallback((text: string, role: Role, id?: string): string => {
    const messageId = id || Date.now().toString();
    const newMessage: Message = { id: messageId, text, role };
    setMessages((prev) => [...prev, newMessage]);

    if (role === 'user') {
      const newProgress = progress.current + 1;
      if (newProgress >= progress.total) {
        setIsLessonComplete(true);
      }
      setProgress(p => ({ ...p, current: newProgress }));
    }
    return messageId;
  }, [progress]);

  const generatePracticeReport = useCallback(async () => {
    if (!aiRef.current) return;
    setIsGeneratingReport(true);
    setError(null);

    const reportMessageId = addMessage('Generating your practice report...', 'model');

    try {
        const conversationHistory = messages
            .filter(msg => msg.role === 'user')
            .map(msg => `- "${msg.text}"`)
            .join('\n');
        
        const prompt = `Based on the following user messages, please provide a practice report.\n\nUser messages:\n${conversationHistory}`;
        
        const reportResponse = await aiRef.current.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: "You are an expert English teacher. Analyze the user's messages. Provide a brief, encouraging summary of their performance. Then, identify up to 3 key grammatical errors, showing the original text, the correction, and a brief explanation. Also, identify up to 3 words or phrases that might be challenging to pronounce for an English learner and provide simple phonetic guidance or tips. Finally, offer 2-3 alternative phrases or richer vocabulary they could have used. Respond ONLY with the JSON object matching the provided schema.",
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        summary: { type: Type.STRING, description: "A brief, encouraging summary of the user's performance." },
                        corrections: {
                            type: Type.ARRAY,
                            description: "An array of corrections for the user's mistakes.",
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    original: { type: Type.STRING, description: "The user's original text with the error." },
                                    corrected: { type: Type.STRING, description: "The corrected version of the text." },
                                    explanation: { type: Type.STRING, description: "A brief explanation of the grammar rule."}
                                }
                            }
                        },
                        pronunciation: {
                            type: Type.ARRAY,
                            description: "An array of pronunciation feedback.",
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    word: { type: Type.STRING, description: "The word or phrase with potential pronunciation difficulty." },
                                    feedback: { type: Type.STRING, description: "Simple phonetic guidance or tips for pronunciation." }
                                }
                            }
                        },
                        suggestions: {
                            type: Type.ARRAY,
                            description: "An array of suggested alternative phrases or vocabulary.",
                            items: { type: Type.STRING }
                        }
                    }
                }
            }
        });
        
        const reportJson = JSON.parse(reportResponse.text) as PracticeReport;
        
        setMessages(prev => prev.map(msg => 
            msg.id === reportMessageId 
            ? { ...msg, text: '', report: reportJson } 
            : msg
        ));

    } catch(e) {
        const errorMessage = e instanceof Error ? e.message : "An error occurred while generating the report.";
        setError(errorMessage);
        setMessages(prev => prev.map(msg => 
            msg.id === reportMessageId 
            ? { ...msg, text: `Sorry, I couldn't generate a report: ${errorMessage}` } 
            : msg
        ));
    } finally {
        setIsGeneratingReport(false);
    }

  }, [messages, addMessage]);


  useEffect(() => {
    if (isLessonComplete && !isGeneratingReport) {
        generatePracticeReport();
    }
  }, [isLessonComplete, isGeneratingReport, generatePracticeReport]);

  const sendMessageToAI = useCallback(async (text: string) => {
    if (!chatSession) {
      const errorMsg = "Chat session is not initialized. Please check your API key.";
      setError(errorMsg);
      addMessage(errorMsg, 'model');
      return;
    }
    setIsStreaming(true);
    try {
      const stream = await chatSession.sendMessageStream({ message: text });
      
      const newMessageId = Date.now().toString();
      setMessages((prev) => [...prev, { id: newMessageId, role: 'model', text: '' }]);

      let accumulatedText = '';
      for await (const chunk of stream) {
        accumulatedText += chunk.text;
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === newMessageId ? { ...msg, text: accumulatedText } : msg
          )
        );
      }
    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred while communicating with the AI.';
        setError(errorMessage);
        addMessage(`Error: ${errorMessage}`, 'model');
    } finally {
      setIsStreaming(false);
    }
  }, [chatSession, addMessage]);

  const handleSend = useCallback((text: string) => {
    if (isLessonComplete) return;
    setError(null);
    addMessage(text, 'user');
    sendMessageToAI(text);
  }, [addMessage, sendMessageToAI, isLessonComplete]);

  const { isRecording, startRecording, stopRecording, speak } = useSpeech({
    onTranscript: handleSend,
    onError: setError,
  });

  const handleLevelChange = (newLevel: Level) => {
    setLevel(newLevel);
  };

  const handleScenarioChange = (newScenario: Scenario) => {
    setScenario(newScenario);
  };

  const handleNewLesson = () => {
    setIsLessonComplete(false);
    setProgress({ current: 0, total: 5 });
    addMessage(`Let's practice this scenario again! ${scenario.prompt}`, 'model');
  };

  const isInputDisabled = isStreaming || isLessonComplete || isGeneratingReport;

  return (
    <div className="bg-gradient-to-br from-blue-400 to-purple-500 min-h-screen flex justify-center items-center p-4 font-sans">
      <div className="w-full max-w-lg h-[95vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        <Header onClearChat={resetSession} />
        <LevelSelector currentLevel={level} onLevelChange={handleLevelChange} />
        <LessonProgress current={progress.current} total={progress.total} />
        <ScenarioSelector scenarios={scenarios} currentScenario={scenario} onScenarioChange={handleScenarioChange} />
        
        {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 text-sm shrink-0" role="alert">
                <p className="font-bold">An error occurred</p>
                <p>{error}</p>
            </div>
        )}

        <ChatContainer messages={messages} isLoading={isStreaming} onSpeak={speak} />
        <div className="p-4 border-t border-gray-200 bg-gray-50 flex flex-col items-center shrink-0">
            {isLessonComplete && !isGeneratingReport && (
                <button 
                    onClick={handleNewLesson}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 mb-3 text-white font-semibold rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-gradient-to-r from-green-500 to-teal-500 focus:ring-green-400"
                >
                    <RestartIcon className="w-5 h-5" />
                    Start New Lesson
                </button>
            )}
            <VoiceRecorder 
                isRecording={isRecording} 
                onStart={() => {
                    setError(null);
                    startRecording();
                }} 
                onStop={stopRecording} 
                disabled={isInputDisabled}
            />
            <InputArea onSend={handleSend} disabled={isInputDisabled} />
        </div>
      </div>
    </div>
  );
};

export default App;