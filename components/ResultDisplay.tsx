
import React from 'react';
import { ClipboardList, ShieldCheck, Percent, Info } from 'lucide-react';
import { ValidationResponse } from '../types';
import { ValidationCard } from './ValidationCard';

interface ResultDisplayProps {
  data: ValidationResponse;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ data }) => {
  const { extracted_fields, validation_results, summary, confidence_score } = data;

  const scorePercentage = Math.round(confidence_score * 100);
  const scoreColor = confidence_score > 0.8 ? 'text-green-500' : confidence_score > 0.5 ? 'text-amber-500' : 'text-red-500';

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Extracted Data */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <ClipboardList className="w-24 h-24" />
            </div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-slate-400" />
              Extracted Parameters
            </h3>
            <div className="space-y-3">
              {Object.entries(extracted_fields).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                  <span className="text-xs font-medium text-slate-500 capitalize">{key.replace(/_/g, ' ')}</span>
                  <span className={`text-sm font-semibold ${value ? 'text-slate-800' : 'text-slate-300 italic'}`}>
                    {value ?? 'Not specified'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Percent className="w-4 h-4 text-slate-400" />
              Confidence Score
            </h3>
            <div className="flex flex-col items-center justify-center py-4">
              <div className="relative w-32 h-32 flex items-center justify-center mb-2">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="64" cy="64" r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-slate-100"
                  />
                  <circle
                    cx="64" cy="64" r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={364.4}
                    strokeDashoffset={364.4 * (1 - confidence_score)}
                    className={`${scoreColor} transition-all duration-1000 ease-out`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-3xl font-bold ${scoreColor}`}>{scorePercentage}%</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 text-center">AI Analysis Reliability</p>
            </div>
          </div>
        </div>

        {/* Right: Validation & Summary */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-blue-600 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
              <Info className="w-32 h-32" />
            </div>
            <h3 className="text-sm font-bold opacity-60 uppercase tracking-widest mb-2">Overall Summary</h3>
            <p className="text-lg font-medium leading-relaxed z-10 relative">
              {summary}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-slate-400" />
              Safety & Standard Checks
            </h3>
            <div className="space-y-4">
              {validation_results.map((res, idx) => (
                <ValidationCard key={idx} result={res} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
