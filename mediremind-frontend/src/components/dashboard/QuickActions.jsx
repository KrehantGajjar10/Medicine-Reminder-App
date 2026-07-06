import React from 'react';
import { Search, Phone, Ambulance, Plus } from 'lucide-react';

export default function QuickActions({ setActiveTab }) {
  const actions = [
    { id: 1, label: 'Find pharmacy', subLabel: 'Nearest medical store', icon: Search, color: 'bg-medical-100 text-medical-600', action: () => alert("Map integration coming soon!") },
    { id: 2, label: 'Call doctor', subLabel: 'Reach your physician', icon: Phone, color: 'bg-blue-100 text-blue-600', action: () => alert("Calling Doctor...") },
    { id: 3, label: 'Ambulance', subLabel: 'Emergency services', icon: Ambulance, color: 'bg-emergency-100 text-emergency-600', action: () => alert("Dialing Emergency Services...") },
    { id: 4, label: 'Add medicine', subLabel: 'Track a new dose', icon: Plus, color: 'bg-warning-100 text-warning-600', action: () => setActiveTab('meds') }, // Redirects to Meds tab
  ];

  return (
    <div className="mt-10">
      <h2 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((action) => (
          <button 
            key={action.id}
            onClick={action.action}
            className="flex flex-col items-center p-4 bg-white border border-slate-200 rounded-2xl hover:shadow-md transition-all active:scale-95 group text-center"
          >
            <div className={`p-4 rounded-2xl mb-3 transition-transform group-hover:-translate-y-1 ${action.color}`}>
              <action.icon className="h-6 w-6 shrink-0" />
            </div>
            <span className="text-sm font-semibold text-slate-900">{action.label}</span>
            <span className="text-[10px] text-slate-500 mt-1">{action.subLabel}</span>
          </button>
        ))}
      </div>
    </div>
  );
}