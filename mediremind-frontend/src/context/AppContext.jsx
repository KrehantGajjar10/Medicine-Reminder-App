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

  // Dynamically calculate progress when doses change
  useEffect(() => {
    const totalToday = doses.length;
    const takenToday = doses.filter(d => d.status === "Taken").length;
    setProgress({ taken: takenToday, total: totalToday });
  }, [doses]);

  // Action: Cycle status state (Upcoming -> Taken -> Missed -> Upcoming)
  const toggleDose = (doseId) => {
    setDoses(prevDoses => prevDoses.map(dose => {
      if (dose.id === doseId) {
        let nextStatus = "Upcoming";
        if (dose.status === "Upcoming") nextStatus = "Taken";
        else if (dose.status === "Taken") nextStatus = "Missed";
        
        // Adjust streak based on action
        if (nextStatus === "Taken" && dose.status !== "Taken") {
          setStreak(s => s + 1);
        } else if (nextStatus === "Missed" && dose.status === "Taken") {
          setStreak(s => Math.max(0, s - 1));
        }

        return { ...dose, status: nextStatus };
      }
      return dose;
    }));
  };

  // Action: Trigger Emergency SOS
  const triggerSOS = () => {
    setSosTriggered(true);
    setTimeout(() => setSosTriggered(false), 5000); 
  };

  // Action: Refill pill count stock
  const refillMedicine = (medId) => {
    setMedicines(prevMeds => prevMeds.map(med => {
      if (med.id === medId) {
        return { ...med, stock: med.totalCapacity };
      }
      return med;
    }));
  };

  // Action: Add a new medicine record and generate timeline doses
  const addMedicine = (newMed) => {
    const medId = `med-${Date.now()}`;
    const configuredMed = { ...newMed, id: medId, stock: newMed.totalCapacity };
    
    // Add to inventory
    setMedicines(prev => [...prev, configuredMed]);

    // Generate upcoming calendar timeline slots for today
    const generatedDoses = newMed.times.map((time, idx) => ({
      id: `dose-${medId}-${idx}`,
      medId: medId,
      name: newMed.name,
      time: time,
      status: "Upcoming"
    }));
    
    // Add to timeline
    setDoses(prev => [...prev, ...generatedDoses]);
  };

  return (
    <AppContext.Provider value={{
      profile,
      medicines,
      doses,
      streak,
      progress,
      sosTriggered,
      toggleDose,
      triggerSOS,
      refillMedicine, 
      addMedicine     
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