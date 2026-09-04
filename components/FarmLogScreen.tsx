import React, { useState } from 'react';
import { FarmLog } from '../types';

const mockLogs: FarmLog[] = [
  {
    id: 'l1',
    farmId: 'f1',
    author: 'Nguyen Van An',
    action: 'Drip Nutrient Dosing (NPK 120-60-180)',
    category: 'Fertilization',
    timestamp: '2026-09-03 08:30',
    notes: 'Injected bio-derived organic amino acids for strawberry flowering phase.',
    weatherCondition: 'Sunny 23°C'
  },
  {
    id: 'l2',
    farmId: 'f1',
    author: 'Le Hoang Nam',
    action: 'Beneficial Insects Release (Encarsia formosa)',
    category: 'Pest Control',
    timestamp: '2026-09-02 14:15',
    notes: 'Biological control of whitefly in Greenhouse Zone B.',
    weatherCondition: 'Partly Cloudy 25°C'
  }
];

const FarmLogScreen: React.FC = () => {
  const [logs] = useState<FarmLog[]>(mockLogs);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          Digital Farm Field Logs
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Immutable operational diary for VietGAP certification, audits, and agronomist inspection
        </p>
      </div>

      <div className="space-y-4">
        {logs.map((log) => (
          <div
            key={log.id}
            className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-5 shadow-sm space-y-2"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-primary/20 text-emerald-800 dark:text-primary">
                  {log.category}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1.5">{log.action}</h3>
              </div>
              <span className="text-xs text-slate-400">{log.timestamp}</span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{log.notes}</p>

            <div className="flex justify-between text-[11px] text-slate-500 pt-2 border-t border-black/5 dark:border-white/10">
              <span>Logged by: <strong>{log.author}</strong></span>
              <span>Weather: {log.weatherCondition}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FarmLogScreen;
