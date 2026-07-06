import React from 'react';
import { useApp } from '../../context/AppContext';
import { AlertCircle } from 'lucide-react';

export default function EmergencySOS() {
  const { triggerSOS, sosTriggered, profile } = useApp();

  return (
    <div className={`mt-6 rounded-2xl p-4 transition-all duration-300 ${
      sosTriggered ? 'bg-emergency-500 text-white shadow-lg shadow-emergency-500/30' : 'bg-emergency-50 border border-emergency-100'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-full ${sosTriggered ? 'bg-white/20' : 'bg-emergency-500 text-white'}`}>
            <AlertCircle className="h-6 w-6" />
          </div>
          <div>
            <h3 className={`font-semibold ${sosTriggered ? 'text-white' : 'text-emergency-600'}`}>
              {sosTriggered ? 'SOS Alert Sent!' : 'Emergency SOS'}
            </h3>
            <p className={`text-xs mt-0.5 ${sosTriggered ? 'text-emergency-50' : 'text-emergency-600/70'}`}>
              {sosTriggered ? `Notifying ${profile.emergencyContact.name}...` : 'Instantly alert all family contacts'}
            </p>
          </div>
        </div>
        
        <button 
          onClick={triggerSOS}
          disabled={sosTriggered}
          className={`px-6 py-2.5 rounded-xl font-bold tracking-wide transition-all ${
            sosTriggered 
              ? 'bg-white/20 text-white cursor-not-allowed' 
              : 'bg-emergency-500 text-white hover:bg-emergency-600 active:scale-95 shadow-sm'
          }`}
        >
          SOS
        </button>
      </div>
    </div>
  );
}