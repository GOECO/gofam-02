import React from 'react';
import { farmRepository } from '../repositories/farmRepository';

const FarmDashboardView: React.FC = () => {
  const farm = farmRepository.getFarmById('f1');
  const plots = farmRepository.getPlotsByFarm('f1');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          {farm?.name || 'Smart Farm'} Operations
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Greenhouse microclimate overview and automation metrics
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-5 shadow-sm">
          <span className="text-xs text-slate-400 block">Monitored Zones</span>
          <span className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 block">
            {plots.length} Active Plots
          </span>
        </div>
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-5 shadow-sm">
          <span className="text-xs text-slate-400 block">Water Savings vs Traditional</span>
          <span className="text-2xl font-extrabold text-primary mt-1 block">
            -42.6%
          </span>
        </div>
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-5 shadow-sm">
          <span className="text-xs text-slate-400 block">Solar Generation</span>
          <span className="text-2xl font-extrabold text-amber-500 mt-1 block">
            85.4 kWh Today
          </span>
        </div>
      </div>
    </div>
  );
};

export default FarmDashboardView;
