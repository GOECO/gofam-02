import React from 'react';

interface ESGAnalyticsProps {
  onBack: () => void;
}

const ESGAnalytics: React.FC<ESGAnalyticsProps> = ({ onBack }) => {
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
            ESG &amp; Carbon Footprint Dashboard
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Certified Environmental, Social &amp; Governance metrics for green bond issuance and carbon offsets
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex justify-between items-center text-emerald-500">
            <span className="text-xs font-bold uppercase tracking-wider">Carbon Offset</span>
            <span className="material-symbols-outlined">eco</span>
          </div>
          <span className="text-3xl font-black font-display text-slate-900 dark:text-white block">
            -42.8 MT
          </span>
          <p className="text-xs text-slate-500">CO2 equivalent avoided through closed-loop hydroponics and solar energy</p>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex justify-between items-center text-blue-500">
            <span className="text-xs font-bold uppercase tracking-wider">Water Recycled</span>
            <span className="material-symbols-outlined">water_drop</span>
          </div>
          <span className="text-3xl font-black font-display text-slate-900 dark:text-white block">
            92.4%
          </span>
          <p className="text-xs text-slate-500">Recirculating nutrient drain water filtered via sand and UV sterilizers</p>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex justify-between items-center text-primary">
            <span className="text-xs font-bold uppercase tracking-wider">Bio-diversity Score</span>
            <span className="material-symbols-outlined">nest_eco_leaf</span>
          </div>
          <span className="text-3xl font-black font-display text-slate-900 dark:text-white block">
            A+ Grade
          </span>
          <p className="text-xs text-slate-500">Zero synthetic chemical runoff into local Da Lat water tables</p>
        </div>
      </div>
    </div>
  );
};

export default ESGAnalytics;
