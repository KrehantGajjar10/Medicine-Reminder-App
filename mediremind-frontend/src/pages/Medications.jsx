import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Package, Clock } from 'lucide-react';
import AddMedicineModal from '../components/ui/AddMedicineModal';

export default function Medications() {
  const { medicines } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="max-w-3xl mx-auto pb-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Medications</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your prescriptions & inventory</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-medical-500 text-white px-4 py-2.5 rounded-xl font-semibold shadow-sm hover:bg-medical-600 active:scale-95 transition-all"
        >
          <Plus className="h-5 w-5" />
          <span className="hidden sm:inline">Add Med</span>
        </button>
      </div>

      <div className="space-y-4">
        {medicines.map((med) => (
          <div key={med.id} className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{med.name}</h3>
                <p className="text-sm font-medium text-medical-600 mt-0.5">{med.dosage}</p>
              </div>
              <div className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Active
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-100">
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">SCHEDULE</p>
                  <p className="text-sm text-slate-700 font-medium">{med.times.join(', ')}</p>
                  <p className="text-xs text-slate-500">{med.instructions}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Package className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">INVENTORY</p>
                  <p className={`text-sm font-bold ${med.stock <= 5 ? 'text-emergency-600' : 'text-slate-700'}`}>
                    {med.stock} / {med.totalCapacity} left
                  </p>
                  {med.stock <= 5 && <p className="text-xs text-emergency-500">Refill needed soon</p>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mount the Modal */}
      <AddMedicineModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}