import React from 'react';
import { useApp } from '../../context/AppContext';
import { PackageOpen } from 'lucide-react';

export default function RefillAlerts() {
  const { medicines, refillMedicine } = useApp();
  
  // Filter medicines that are running low (e.g., 5 or fewer remaining)
  const lowStockMedicines = medicines.filter(med => med.stock <= 5);

  if (lowStockMedicines.length === 0) return null;

  return (
    <div className="mt-10">
      <h2 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">Refill Alerts</h2>
      <div className="space-y-3">
        {lowStockMedicines.map((med) => (
          <div 
            key={med.id}
            className="flex items-center justify-between p-4 bg-warning-50 border border-warning-200 rounded-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning-100 rounded-lg text-warning-600">
                <PackageOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-warning-800">{med.name}</h3>
                <p className="text-xs text-warning-600 mt-0.5 font-medium">
                  Only {med.stock} {med.stock === 1 ? 'dose' : 'doses'} remaining
                </p>
              </div>
            </div>
            <button 
              onClick={() => refillMedicine(med.id)}
              className="px-4 py-2 bg-white border border-warning-200 text-warning-700 text-sm font-semibold rounded-xl shadow-sm hover:bg-warning-50 active:scale-95 transition-all"
            >
              Refill
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}