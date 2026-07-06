import React from 'react';
import { Home, Pill, User } from 'lucide-react';

export default function BottomNav({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'meds', label: 'Meds', icon: Pill },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <div className="max-w-md mx-auto px-6 h-16 flex items-center justify-between">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${
              activeTab === tab.id 
                ? 'text-medical-600' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <tab.icon className={`h-6 w-6 mb-1 ${activeTab === tab.id ? 'fill-medical-50 stroke-medical-600 stroke-2' : 'stroke-2'}`} />
            <span className={`text-[10px] font-medium tracking-wide ${activeTab === tab.id ? 'font-bold text-medical-700' : ''}`}>
              {tab.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}