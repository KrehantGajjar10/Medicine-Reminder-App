import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AddMedicineModal({ isOpen, onClose }) {
  const { addMedicine } = useApp();
  
  // Local form state
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    instructions: '',
    totalCapacity: '',
    time: '08:00 AM'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construct the new medicine object mapping to our mock schema
    const newMed = {
      name: formData.name,
      dosage: formData.dosage,
      instructions: formData.instructions,
      totalCapacity: parseInt(formData.totalCapacity, 10) || 30,
      times: [formData.time] // Storing as an array for our schema
    };

    addMedicine(newMed);
    
    // Reset form and close modal
    setFormData({ name: '', dosage: '', instructions: '', totalCapacity: '', time: '08:00 AM' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-100 flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-3xl sm:rounded-2xl shadow-2xl overflow-hidden animate-fade-in">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-900">Add New Medication</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 bg-white rounded-full border border-slate-200">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Medicine Name</label>
            <input 
              required
              type="text" 
              placeholder="e.g. Amoxicillin"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-all text-sm font-medium"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Dosage</label>
              <input 
                required
                type="text" 
                placeholder="e.g. 1 Tablet"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-500 transition-all text-sm font-medium"
                value={formData.dosage}
                onChange={(e) => setFormData({...formData, dosage: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Quantity</label>
              <input 
                required
                type="number" 
                placeholder="e.g. 30"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-500 transition-all text-sm font-medium"
                value={formData.totalCapacity}
                onChange={(e) => setFormData({...formData, totalCapacity: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Instructions</label>
              <input 
                required
                type="text" 
                placeholder="e.g. After meal"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-500 transition-all text-sm font-medium"
                value={formData.instructions}
                onChange={(e) => setFormData({...formData, instructions: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Reminder Time</label>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-500 transition-all text-sm font-medium bg-white"
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
              >
                <option value="08:00 AM">08:00 AM</option>
                <option value="01:00 PM">01:00 PM</option>
                <option value="08:00 PM">08:00 PM</option>
                <option value="10:00 PM">10:00 PM</option>
              </select>
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit" 
              className="w-full bg-medical-500 text-white font-bold py-3.5 rounded-xl hover:bg-medical-600 active:scale-[0.98] transition-all shadow-md shadow-medical-500/20"
            >
              Save Medication
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}