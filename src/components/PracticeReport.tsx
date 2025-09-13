import React from 'react';
import type { PracticeReport } from '../types';
import { AcademicCapIcon, CheckCircleIcon, LightbulbIcon, VolumeIcon } from './icons';

interface PracticeReportProps {
  report: PracticeReport;
  onSpeak: (text: string) => void;
}

const ReportSection: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="mb-4">
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <h3 className="font-semibold text-gray-700">{title}</h3>
    </div>
    <div className="pl-6 border-l-2 border-gray-200">{children}</div>
  </div>
);

const PracticeReport: React.FC<PracticeReportProps> = ({ report, onSpeak }) => {
  return (
    <div className="bg-gray-100/70 p-4 rounded-lg border border-gray-200 shadow-sm animate-fade-in-up self-start w-full">
      <div className="flex items-center gap-3 mb-4">
        <AcademicCapIcon className="w-8 h-8 text-purple-500" />
        <div>
            <h2 className="text-lg font-bold text-gray-800">Practice Report</h2>
            <p className="text-xs text-gray-500">Here's your feedback for this session!</p>
        </div>
      </div>

      <ReportSection title="Summary" icon={<AcademicCapIcon className="w-4 h-4 text-purple-500" />}>
        <p className="text-sm text-gray-600">{report.summary}</p>
      </ReportSection>

      {report.corrections && report.corrections.length > 0 && (
        <ReportSection title="Grammar Corrections" icon={<CheckCircleIcon className="w-4 h-4 text-green-500" />}>
          <ul className="space-y-3">
            {report.corrections.map((c, i) => (
              <li key={i} className="text-sm">
                <p><span className="bg-red-100 text-red-700 px-1 rounded-sm font-mono text-xs">"{c.original}"</span></p>
                <p className="my-1">↓</p>
                <p><span className="bg-green-100 text-green-700 px-1 rounded-sm font-mono text-xs">"{c.corrected}"</span></p>
                {c.explanation && <p className="mt-1 text-xs text-gray-500 italic">{c.explanation}</p>}
              </li>
            ))}
          </ul>
        </ReportSection>
      )}

      {report.pronunciation && report.pronunciation.length > 0 && (
        <ReportSection title="Pronunciation Tips" icon={<VolumeIcon className="w-4 h-4 text-blue-500" />}>
           <ul className="space-y-3">
             {report.pronunciation.map((p, i) => (
               <li key={i} className="text-sm flex items-center gap-3">
                 <button 
                    onClick={() => onSpeak(p.word)}
                    className="p-1.5 rounded-full bg-blue-100 text-blue-500 hover:bg-blue-200 transition-colors"
                    aria-label={`Listen to ${p.word}`}
                 >
                    <VolumeIcon className="w-4 h-4"/>
                 </button>
                 <div>
                    <p className="font-semibold text-gray-800">{p.word}</p>
                    <p className="text-xs text-gray-500">{p.feedback}</p>
                 </div>
               </li>
             ))}
           </ul>
        </ReportSection>
      )}

      {report.suggestions && report.suggestions.length > 0 && (
        <ReportSection title="Vocabulary Suggestions" icon={<LightbulbIcon className="w-4 h-4 text-yellow-500" />}>
          <ul className="list-disc list-inside space-y-1">
            {report.suggestions.map((s, i) => (
              <li key={i} className="text-sm text-gray-600">{s}</li>
            ))}
          </ul>
        </ReportSection>
      )}
    </div>
  );
};

export default PracticeReport;
