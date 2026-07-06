import React from 'react';
import { useApp } from '../context/AppContext';
import { User, Phone, ShieldAlert } from 'lucide-react';

export default function Profile() {
  const { profile } = useApp();

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">Patient Profile</h1>
      
      <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-16 w-16 bg-medical-100 text-medical-600 rounded-full flex items-center justify-center text-2xl font-bold">
            {profile.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">{profile.name}</h2>
            <p className="text-slate-500 font-medium">{profile.age} years old</p>
          </div>
        </div>
        
        <div>
          <p className="text-xs text-slate-400 font-bold tracking-wider uppercase mb-1">Medical Conditions</p>
          <p className="text-slate-700 font-medium bg-slate-50 p-3 rounded-lg border border-slate-100">{profile.condition}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-emergency-50 border border-emergency-100 rounded-2xl p-5">
          <div className="flex items-center gap-2 text-emergency-600 mb-3">
            <ShieldAlert className="h-5 w-5" />
            <h3 className="font-bold">Emergency Contact</h3>
          </div>
          <p className="text-sm font-semibold text-slate-900">{profile.emergencyContact.name} ({profile.emergencyContact.relation})</p>
          <p className="text-sm text-slate-600 mt-1">{profile.emergencyContact.phone}</p>
        </div>
        
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
          <div className="flex items-center gap-2 text-blue-600 mb-3">
            <Phone className="h-5 w-5" />
            <h3 className="font-bold">Primary Care Doctor</h3>
          </div>
          <p className="text-sm font-semibold text-slate-900">{profile.doctor.name}</p>
          <p className="text-xs text-blue-600 font-medium mb-1">{profile.doctor.specialty}</p>
          <p className="text-sm text-slate-600">{profile.doctor.phone}</p>
        </div>
      </div>
    </div>
  );
}