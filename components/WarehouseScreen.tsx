import React from 'react';

const WarehouseScreen: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          Post-Harvest Cold Storage &amp; Silos
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Refrigerated preservation facilities, shelf-life monitoring, and stock balances
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Cold Room #1 (Strawberries)</h3>
            <span className="text-xs font-bold text-blue-500 bg-blue-500/10 px-2.5 py-0.5 rounded-full">
              Temp: +2.0°C • 90% RH
            </span>
          </div>
          <p className="text-xs text-slate-500">Inventory: 480 boxes (Grade A+ Sachinoka)</p>
          <div className="text-xs text-slate-400">Ethylene scrubber status: Active</div>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Cold Room #2 (Tomatoes &amp; Veggies)</h3>
            <span className="text-xs font-bold text-blue-500 bg-blue-500/10 px-2.5 py-0.5 rounded-full">
              Temp: +8.5°C • 85% RH
            </span>
          </div>
          <p className="text-xs text-slate-500">Inventory: 650 kg assorted organic produce</p>
          <div className="text-xs text-slate-400">Chilled air circulation: Nominal</div>
        </div>
      </div>
    </div>
  );
};

export default WarehouseScreen;
