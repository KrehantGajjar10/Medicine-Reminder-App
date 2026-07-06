import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialPatientProfile, initialMedicines, initialTimelineDoses } from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [profile] = useState(initialPatientProfile);
  const [medicines, setMedicines] = useState(initialMedicines);
  const [doses, setDoses] = useState(initialTimelineDoses);
  const [streak, setStreak] = useState(7); 
  const [sosTriggered, setSosTriggered] = useState(false);
  const [progress, setProgress] = useState({ taken: 2, total: 5 });
  
  // Custom Native Toast State
  const [toast, setToast] = useState(null);

  // Custom Native Toast Function
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000); // Auto-hide after 3 seconds
  };

  useEffect(() => {
    const totalToday = doses.length;
    const takenToday = doses.filter(d => d.status === "Taken").length;
    setProgress({ taken: takenToday, total: totalToday });
  }, [doses]);

  const toggleDose = (doseId) => {
    setDoses(prevDoses => prevDoses.map(dose => {
      if (dose.id === doseId) {
        let nextStatus = "Upcoming";
        if (dose.status === "Upcoming") nextStatus = "Taken";
        else if (dose.status === "Taken") nextStatus = "Missed";
        
        if (nextStatus === "Taken" && dose.status !== "Taken") {
          setStreak(s => s + 1);
          showToast(`💊 ${dose.name} logged!`);
        } else if (nextStatus === "Missed" && dose.status === "Taken") {
          setStreak(s => Math.max(0, s - 1));
        }

        return { ...dose, status: nextStatus };
      }
      return dose;
    }));
  };

  const triggerSOS = () => {
    setSosTriggered(true);
    showToast('🚨 Emergency SOS Activated!', 'error');
    setTimeout(() => {
      setSosTriggered(false);
      showToast('Emergency alert resolved.', 'success');
    }, 5000); 
  };

  const refillMedicine = (medId) => {
    setMedicines(prevMeds => prevMeds.map(med => {
      if (med.id === medId) {
        showToast(`📦 ${med.name} refill ordered!`);
        return { ...med, stock: med.totalCapacity };
      }
      return med;
    }));
  };

  const addMedicine = (newMed) => {
    const medId = `med-${Date.now()}`;
    const configuredMed = { ...newMed, id: medId, stock: newMed.totalCapacity };
    
    setMedicines(prev => [...prev, configuredMed]);

    const generatedDoses = newMed.times.map((time, idx) => ({
      id: `dose-${medId}-${idx}`,
      medId: medId,
      name: newMed.name,
      time: time,
      status: "Upcoming"
    }));
    
    setDoses(prev => [...prev, ...generatedDoses]);
    showToast('✅ New medication added successfully!');
  };

  return (
    <AppContext.Provider value={{
      profile, medicines, doses, streak, progress, sosTriggered, toast,
      toggleDose, triggerSOS, refillMedicine, addMedicine     
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be inside an AppProvider");
  return context;
}