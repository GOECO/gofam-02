import React, { useState, useEffect } from 'react';
import { AIDiagnosisRecord } from '../types';

interface AICameraHistoryProps {
  onSelect: (record: AIDiagnosisRecord) => void;
  onBack: () => void;
}

const defaultMockHistory: AIDiagnosisRecord[] = [
  {
    id: 'diag_101',
    date: '2026-09-03',
    plantName: 'Japanese Strawberry (Sachinoka)',
    diseaseName: 'Powdery Mildew (Podosphaera aphanis)',
    confidence: 94.8,
    severity: 'medium',
    imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80',
    symptoms: ['White powdery fungal patches on lower leaf surface', 'Slight leaf curl'],
    causes: ['High humidity (>75%) coupled with moderate temperatures'],
    treatment: ['Apply bio-fungicide Bacillus subtilis (2ml/L)'],
    prevention: ['Increase circulation fans to keep canopy airflow at 0.4 m/s'],
    notes: 'Detected in Zone A. Bio-treatment dispatched.',
    status: 'confirmed'
  },
  {
    id: 'diag_102',
    date: '2026-08-30',
    plantName: 'Sweet Cherry Tomato',
    diseaseName: 'Early Blight (Alternaria solani)',
    confidence: 91.2,
    severity: 'high',
    imageUrl: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80',
    symptoms: ['Concentric dark brown rings with yellow halo on older foliage'],
    causes: ['Prolonged leaf wetness exceeding 4 hours'],
    treatment: ['Copper octanoate bio-fungicidal spray'],
    prevention: ['Switch to sub-surface drip irrigation'],
    notes: 'Greenhouse B inspection point #4.',
    status: 'resolved'
  }
];

const AICameraHistory: React.FC<AICameraHistoryProps> = ({ onSelect, onBack }) => {
  const [history, setHistory] = useState<AIDiagnosisRecord[]>(defaultMockHistory);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('gofam_ai_records');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setHistory([...parsed, ...defaultMockHistory]);
        }
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            AI Scan History
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Archive of computer vision inspection telemetry and health reports
          </p>
        </div>
      </div>

      {/* History List */}
      <div className="space-y-3">
        {history.map((record) => (
          <div
            key={record.id}
            onClick={() => onSelect(record)}
            className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-4 hover:border-primary/50 cursor-pointer transition-all shadow-sm flex items-center justify-between"
          >
            <div className="flex items-center space-x-4">
              <img
                src={record.imageUrl}
                alt={record.plantName}
                className="w-16 h-16 rounded-xl object-cover ring-1 ring-black/10 dark:ring-white/10"
              />
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {record.diseaseName}
                  </h3>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      record.severity === 'high'
                        ? 'bg-red-500/20 text-red-500'
                        : 'bg-amber-500/20 text-amber-500'
                    }`}
                  >
                    {record.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {record.plantName} • {record.date}
                </p>
                <span className="text-[11px] text-primary font-medium mt-1 inline-block">
                  Confidence: {record.confidence}%
                </span>
              </div>
            </div>

            <span className="material-symbols-outlined text-slate-400">chevron_right</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AICameraHistory;
