import React from 'react';
import { AIDiagnosisRecord } from '../types';

interface AICameraDetailProps {
  initialRecord: AIDiagnosisRecord;
  onBack: () => void;
}

const AICameraDetail: React.FC<AICameraDetailProps> = ({ initialRecord, onBack }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              Diagnosis Report
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Analysis ID: {initialRecord.id} • {initialRecord.date}
            </p>
          </div>
        </div>

        <span
          className={`text-xs font-extrabold px-3 py-1 rounded-full uppercase ${
            initialRecord.severity === 'high'
              ? 'bg-red-500/20 text-red-500'
              : initialRecord.severity === 'medium'
              ? 'bg-amber-500/20 text-amber-500'
              : 'bg-emerald-500/20 text-emerald-500'
          }`}
        >
          {initialRecord.severity} Severity
        </span>
      </div>

      {/* Main Specimen Card */}
      <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className="h-64 sm:h-auto relative">
            <img
              src={initialRecord.imageUrl}
              alt={initialRecord.plantName}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md border border-white/20 rounded-full px-3 py-1 text-xs text-white font-medium">
              🌿 {initialRecord.plantName}
            </div>
          </div>

          <div className="p-6 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-primary mb-1">
                <span className="material-symbols-outlined text-base">verified</span>
                <span>AI Confidence: {initialRecord.confidence}%</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                {initialRecord.diseaseName}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                {initialRecord.notes}
              </p>
            </div>

            <div className="bg-black/5 dark:bg-white/5 rounded-2xl p-3 text-xs space-y-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300 block">Status</span>
              <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="capitalize">{initialRecord.status} Diagnosis</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Agronomic Remediation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Symptoms & Causes */}
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
            <span className="material-symbols-outlined text-amber-500 text-lg">warning</span>
            <span>Identified Symptoms</span>
          </h3>
          <ul className="space-y-2">
            {initialRecord.symptoms.map((symp, i) => (
              <li key={i} className="text-xs text-slate-600 dark:text-slate-300 flex items-start space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <span>{symp}</span>
              </li>
            ))}
          </ul>

          <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2 pt-3 border-t border-black/5 dark:border-white/10">
            <span className="material-symbols-outlined text-slate-400 text-lg">help_outline</span>
            <span>Likely Causes</span>
          </h3>
          <ul className="space-y-2">
            {initialRecord.causes.map((cause, i) => (
              <li key={i} className="text-xs text-slate-600 dark:text-slate-300 flex items-start space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                <span>{cause}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Treatment & Prevention */}
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
            <span className="material-symbols-outlined text-emerald-500 text-lg">healing</span>
            <span>Recommended Bio-Treatment</span>
          </h3>
          <ul className="space-y-2">
            {initialRecord.treatment.map((treat, i) => (
              <li key={i} className="text-xs text-slate-600 dark:text-slate-300 flex items-start space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                <span>{treat}</span>
              </li>
            ))}
          </ul>

          <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2 pt-3 border-t border-black/5 dark:border-white/10">
            <span className="material-symbols-outlined text-blue-500 text-lg">shield</span>
            <span>Long-term Prevention</span>
          </h3>
          <ul className="space-y-2">
            {initialRecord.prevention.map((prev, i) => (
              <li key={i} className="text-xs text-slate-600 dark:text-slate-300 flex items-start space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                <span>{prev}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AICameraDetail;
