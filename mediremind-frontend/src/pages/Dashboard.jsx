import React from 'react';
import ProgressCard from '../components/dashboard/ProgressCard';
import EmergencySOS from '../components/dashboard/EmergencySOS';
import QuickActions from '../components/dashboard/QuickActions';
import DueTodayList from '../components/dashboard/DueTodayList';
import RefillAlerts from '../components/dashboard/RefillAlerts';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const { profile } = useApp();
  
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
      
      {/* Timeline & Alerts */}
      <DueTodayList />
      <RefillAlerts />
      
    </div>
  );
}