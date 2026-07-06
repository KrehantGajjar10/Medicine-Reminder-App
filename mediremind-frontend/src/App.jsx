import React, { useState } from 'react';
import AppShell from './components/layout/AppShell';
import Dashboard from './pages/Dashboard';
import Medications from './pages/Medications';
import Profile from './pages/Profile';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  // Simple state-based router
  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <Dashboard />;
      case 'meds':
        return <Medications />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell activeTab={activeTab} setActiveTab={setActiveTab}>
      {/* Key forces re-render of animations when switching tabs */}
      <div key={activeTab} className="animate-fade-in">
        {renderScreen()}
      </div>
    </AppShell>
  );
}