import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import AppShell from './components/layout/AppShell';
import Dashboard from './pages/Dashboard';
import Medications from './pages/Medications';
import Profile from './pages/Profile';

// Our custom, dependency-free Toast Component
function CustomToaster() {
  const { toast } = useApp();
  if (!toast) return null;

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-999 animate-fade-in pointer-events-none">
      <div className={`px-6 py-3.5 rounded-full shadow-xl font-semibold text-sm tracking-wide text-white transition-all
        ${toast.type === 'error' ? 'bg-emergency-600 shadow-emergency-500/30' : 'bg-slate-900 shadow-slate-900/20'}`}
      >
        {toast.message}
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'home': return <Dashboard />;
      case 'meds': return <Medications />;
      case 'profile': return <Profile />;
      default: return <Dashboard />;
    }
  };

  return (
    <>
      <CustomToaster />
      <AppShell activeTab={activeTab} setActiveTab={setActiveTab}>
        <div key={activeTab} className="animate-fade-in">
          {renderScreen()}
        </div>
      </AppShell>
    </>
  );
}