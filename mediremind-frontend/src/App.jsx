import React from 'react';
import AppShell from './components/layout/AppShell';

export default function App() {
  return (
    <AppShell>
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">System Core Engaged</h2>
        <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
          Chapter 1 initialized successfully under Tailwind v4. Architecture layout shells and design variables are completely compiled and active.
        </p>
      </div>
    </AppShell>
  );
}