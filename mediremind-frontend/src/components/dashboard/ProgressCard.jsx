import React from 'react';
import { useApp } from '../../context/AppContext';

export default function ProgressCard() {
  const { progress, streak } = useApp();
  const percentage = progress.total > 0 ? Math.round((progress.taken / progress.total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Progress Tracker */}
      <div className="bg-medical-100 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-center">
        <h3 className="text-medical-800 font-medium text-sm mb-1">Today's progress</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-medical-700">{progress.taken}</span>
          <span className="text-xl font-medium text-medical-600/70">/ {progress.total}</span>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4 h-2 w-full bg-medical-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-medical-500 transition-all duration-1000 ease-out rounded-full"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Streak Engine */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-center shadow-sm">
        <h3 className="text-slate-500 font-medium text-sm mb-1">Streak</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-slate-900">{streak}</span>
          <span className="text-sm font-medium text-slate-500">days in a row</span>
        </div>
        <p className="text-xs text-medical-600 mt-2 font-medium">Keep it up! You're doing great.</p>
      </div>
    </div>
  );
}