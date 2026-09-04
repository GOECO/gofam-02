import React from 'react';

interface AIInsightsDashboardProps {
  onBack: () => void;
}

const AIInsightsDashboard: React.FC<AIInsightsDashboardProps> = ({ onBack }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            AI Crop Yield &amp; Disease Forecasting
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Predictive modeling combining microclimate sensor timeseries and satellite NDVI data
          </p>
        </div>
      </div>

      <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center space-x-2 text-primary text-xs font-bold uppercase">
          <span className="material-symbols-outlined text-base">psychology</span>
          <span>Next 14-Day Agronomic Forecast</span>
        </div>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
          Strawberry Zone A is entering its peak sugar accumulation window (Brix &gt; 11.5). Night temperatures dropping below 15°C will enhance anthocyanin synthesis, accelerating natural red coloration. Maintain EC at 1.4 mS/cm to prevent fruit cracking.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-black/5 dark:border-white/10 text-xs">
          <div className="p-3 bg-black/5 dark:bg-white/5 rounded-xl">
            <span className="text-slate-400 block">Fungal Infection Risk</span>
            <span className="text-emerald-500 font-bold text-sm">Low (6%)</span>
          </div>
          <div className="p-3 bg-black/5 dark:bg-white/5 rounded-xl">
            <span className="text-slate-400 block">Spider Mite Vulnerability</span>
            <span className="text-amber-500 font-bold text-sm">Moderate (24%)</span>
          </div>
          <div className="p-3 bg-black/5 dark:bg-white/5 rounded-xl">
            <span className="text-slate-400 block">Yield Forecast Accuracy</span>
            <span className="text-primary font-bold text-sm">96.4%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsightsDashboard;
