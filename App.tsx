
import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultDisplay } from './components/ResultDisplay';
import { validateCableDesign } from './services/geminiService';
import { ValidationState, ValidationResponse } from './types';
import { AlertCircle, History, RotateCcw } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<ValidationState>({
    loading: false,
    error: null,
    result: null,
  });

  const [history, setHistory] = useState<ValidationResponse[]>([]);

  const handleValidate = async (input: string) => {
    setState({ loading: true, error: null, result: null });
    try {
      const result = await validateCableDesign(input);
      setState({ loading: false, error: null, result });
      setHistory(prev => [result, ...prev].slice(0, 5));
    } catch (err: any) {
      setState({ loading: false, error: err.message || 'An unexpected error occurred', result: null });
    }
  };

  const reset = () => {
    setState({ loading: false, error: null, result: null });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Header />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Safety First <span className="text-blue-600">Cable Validation</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Instant AI-powered verification of cable designs. Ensure compliance with standards, safety limits, and engineering best practices in seconds.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Main Input */}
          {!state.result && !state.loading && (
             <InputCard onValidate={handleValidate} loading={state.loading} />
          )}

          {/* Loading Placeholder */}
          {state.loading && (
            <div className="space-y-6">
               <div className="h-40 bg-white rounded-2xl border border-slate-200 animate-pulse flex items-center justify-center">
                  <div className="text-slate-400 font-medium flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-slate-300 border-t-blue-500 rounded-full animate-spin" />
                    Our AI is reviewing standards and safety tables...
                  </div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="h-64 bg-white rounded-2xl border border-slate-200 animate-pulse" />
                  <div className="h-64 bg-white rounded-2xl border border-slate-200 animate-pulse" />
               </div>
            </div>
          )}

          {/* Error Message */}
          {state.error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3 text-red-700">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p className="text-sm font-medium">{state.error}</p>
              <button 
                onClick={() => setState({ ...state, error: null })}
                className="ml-auto text-xs font-bold hover:underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Results Display */}
          {state.result && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Analysis Report</h2>
                <button 
                  onClick={reset}
                  className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" /> Start New Session
                </button>
              </div>
              <ResultDisplay data={state.result} />
            </div>
          )}

          {/* History Sidebar/Section (Only if no active result) */}
          {!state.result && !state.loading && history.length > 0 && (
            <div className="pt-8 border-t border-slate-200">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <History className="w-4 h-4" /> Recent Validations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {history.map((h, i) => (
                  <button
                    key={i}
                    onClick={() => setState({ ...state, result: h })}
                    className="text-left p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-sm transition-all group"
                  >
                    <p className="text-sm font-semibold text-slate-800 line-clamp-1 mb-1 group-hover:text-blue-600">
                      {h.summary}
                    </p>
                    <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      <span>Conf: {Math.round(h.confidence_score * 100)}%</span>
                      <span>Results: {h.validation_results.length}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[10px] text-slate-300 max-w-lg mx-auto leading-relaxed">
            Note: This tool is an AI assistant intended to support engineering professionals. Results should be verified against official international standards and local electrical codes.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
