import React from 'react';
import { Bell, Activity } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Core */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-medical-600 text-white shadow-md shadow-medical-500/20">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900">MediRemind</span>
            <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-medical-50 text-medical-700 border border-medical-200">v1.0</span>
          </div>
        </div>

        {/* Action Systems */}
        <div className="flex items-center gap-4">
          <button className="relative p-2 text-slate-500 hover:text-slate-900 transition-colors rounded-full hover:bg-slate-100">
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-warning-500 ring-2 ring-white"></span>
            <Bell className="h-5 w-5" />
          </button>
          
          <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
            <div className="h-9 w-9 rounded-full bg-slate-200 border-2 border-medical-500 flex items-center justify-center text-sm font-semibold text-slate-700">
              JD
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-slate-900 leading-none">John Doe</p>
              <p className="text-xs text-slate-500 mt-1">Patient Profile</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}