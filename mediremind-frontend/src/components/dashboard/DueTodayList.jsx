import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, Circle, XCircle } from 'lucide-react';

export default function DueTodayList() {
  const { doses, toggleDose } = useApp();

  // Helper function to determine styling based on dose status
  const getStatusStyles = (status) => {
    switch (status) {
      case 'Taken':
        return {
          bg: 'bg-medical-50',
          border: 'border-medical-200',
          text: 'text-medical-700',
          badge: 'bg-medical-100 text-medical-700',
          icon: <CheckCircle2 className="h-6 w-6 text-medical-500" />
        };
      case 'Missed':
        return {
          bg: 'bg-emergency-50',
          border: 'border-emergency-200',
          text: 'text-emergency-700',
          badge: 'bg-emergency-100 text-emergency-700',
          icon: <XCircle className="h-6 w-6 text-emergency-500" />
        };
      default: // Upcoming
        return {
          bg: 'bg-white',
          border: 'border-slate-200',
          text: 'text-slate-700',
          badge: 'bg-warning-100 text-warning-700',
          icon: <Circle className="h-6 w-6 text-slate-300 group-hover:text-medical-300 transition-colors" />
        };
    }
  };

  return (
    <div className="mt-10">
      <h2 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">Due Today</h2>
      <div className="space-y-3">
        {doses.map((dose) => {
          const styles = getStatusStyles(dose.status);
          
          return (
            <div 
              key={dose.id}
              onClick={() => toggleDose(dose.id)}
              className={`group flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer hover:shadow-sm active:scale-[0.99] ${styles.bg} ${styles.border}`}
            >
              <div className="flex items-center gap-4">
                <div className="shrink-0">
                  {styles.icon}
                </div>
                <div>
                  <h3 className={`font-semibold ${styles.text}`}>{dose.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-500">{dose.time}</span>
                    <span className="text-slate-300 text-xs">•</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${styles.badge}`}>
                      {dose.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}