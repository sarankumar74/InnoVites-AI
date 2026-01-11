
import React, { useState } from 'react';
import { Send, Lightbulb } from 'lucide-react';
import { EXAMPLE_INPUTS } from '../constants';

interface InputCardProps {
  onValidate: (input: string) => void;
  loading: boolean;
}

export const InputCard: React.FC<InputCardProps> = ({ onValidate, loading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !loading) {
      onValidate(input.trim());
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
        <Lightbulb className="w-5 h-5 text-blue-500" />
        Input Cable Specifications
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., 25 sqmm copper cable with XLPE insulation for 1kV..."
            className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-slate-700"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className={`absolute bottom-3 right-3 flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              loading || !input.trim()
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200'
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing...
              </span>
            ) : (
              <>
                Analyze <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
        
        <div>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Quick Examples</p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLE_INPUTS.map((ex, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setInput(ex)}
                className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-full border border-slate-200 transition-colors"
                disabled={loading}
              >
                {ex.length > 40 ? ex.substring(0, 40) + '...' : ex}
              </button>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
};
