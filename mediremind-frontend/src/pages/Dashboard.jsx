import React from 'react';
import ProgressCard from '../components/dashboard/ProgressCard';
import EmergencySOS from '../components/dashboard/EmergencySOS';
import QuickActions from '../components/dashboard/QuickActions';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const { profile } = useApp();
  
  // Format current date cleanly
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long' 
  });

  return (
    <div className="max-w-3xl mx-auto pb-20">
      {/* Dashboard Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Hello, {profile.name.split(' ')[0]} 👋
        </h1>
        <p className="text-sm text-slate-500 mt-1">{today}</p>
      </div>

      {/* Top Widgets */}
      <ProgressCard />
      <EmergencySOS />
      <QuickActions />
      
      {/* Chapter 4 Placeholder */}
      <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
        <h2 className="text-sm font-semibold text-slate-500">Timeline & Alerts Module</h2>
        <p className="mt-1 text-xs text-slate-400">Reserved for Chapter 4</p>
      </div>
    </div>
  );
}