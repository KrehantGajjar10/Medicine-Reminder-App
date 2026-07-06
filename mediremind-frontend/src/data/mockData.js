export const initialPatientProfile = {
  name: "John Doe",
  age: 68,
  condition: "Type 2 Diabetes & Hypertension",
  emergencyContact: {
    name: "Jane Doe",
    relation: "Spouse",
    phone: "+91 98765 43210"
  },
  doctor: {
    name: "Dr. Alok Sharma",
    specialty: "Cardiologist",
    phone: "+91 91234 56789"
  }
};

export const initialMedicines = [
  {
    id: "med-1",
    name: "Metformin 500mg",
    dosage: "1 tablet",
    instructions: "Twice daily - After meals",
    stock: 3, // Low stock alert trigger
    totalCapacity: 60,
    times: ["08:00 AM", "08:00 PM"]
  },
  {
    id: "med-2",
    name: "Lisinopril 10mg",
    dosage: "1 tablet",
    instructions: "Once daily - Empty stomach",
    stock: 28,
    totalCapacity: 30,
    times: ["09:00 AM"]
  },
  {
    id: "med-3",
    name: "Vitamin D3",
    dosage: "1 softgel",
    instructions: "Once daily - With morning meal",
    stock: 14,
    totalCapacity: 15,
    times: ["01:00 PM"]
  },
  {
    id: "med-4",
    name: "Atorvastatin 20mg",
    dosage: "1 tablet",
    instructions: "Once daily - Before sleeping",
    stock: 45,
    totalCapacity: 50,
    times: ["09:00 PM"]
  }
];

export const initialTimelineDoses = [
  { id: "dose-1", medId: "med-1", name: "Metformin 500mg", time: "08:00 AM", status: "Missed" },
  { id: "dose-2", medId: "med-2", name: "Lisinopril 10mg", time: "09:00 AM", status: "Taken" },
  { id: "dose-3", medId: "med-3", name: "Vitamin D3", time: "01:00 PM", status: "Taken" },
  { id: "dose-4", medId: "med-1", name: "Metformin 500mg", time: "08:00 PM", status: "Upcoming" },
  { id: "dose-5", medId: "med-4", name: "Atorvastatin 20mg", time: "09:00 PM", status: "Upcoming" }
];