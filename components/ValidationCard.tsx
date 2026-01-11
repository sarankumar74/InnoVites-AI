
import React from 'react';
import { STATUS_COLORS, STATUS_ICONS } from '../constants';
import { ValidationResult } from '../types';

interface ValidationCardProps {
  result: ValidationResult;
}

export const ValidationCard: React.FC<ValidationCardProps> = ({ result }) => {
  const { field, provided, expected, status, explanation } = result;

  return (
    <div className={`p-4 rounded-xl border ${STATUS_COLORS[status]} flex gap-4 transition-all hover:shadow-md`}>
      <div className="mt-1 shrink-0">{STATUS_ICONS[status]}</div>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <h4 className="font-semibold text-slate-900 capitalize">
            {field.replace(/_/g, ' ')}
          </h4>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest bg-white/50`}>
            {status}
          </span>
        </div>
        <div className="text-sm text-slate-600 space-y-2">
          <div className="flex gap-4">
            {provided && (
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Provided</span>
                <span className="font-medium">{provided}</span>
              </div>
            )}
            {expected && (
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Expected/Ref</span>
                <span className="font-medium">{expected}</span>
              </div>
            )}
          </div>
          <p className="leading-relaxed opacity-90 italic">"{explanation}"</p>
        </div>
      </div>
    </div>
  );
};
