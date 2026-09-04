import React from 'react';

const YieldReport: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          Seasonal Crop Harvest &amp; Yield Analytics
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Historical yield comparisons across greenhouse zones and organic fertilizer regimens
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Zone A: Strawberry Output</h3>
          <p className="text-xs text-slate-500 mb-4">Total harvested: 4.8 Metric Tons (+18% vs projected)</p>
          <div className="h-4 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full w-[88%]" />
          </div>
          <span className="text-[11px] text-slate-400 mt-2 block">88% of target cycle achieved</span>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Zone B: Cherry Tomato Output</h3>
          <p className="text-xs text-slate-500 mb-4">Total harvested: 3.2 Metric Tons (+8% vs projected)</p>
          <div className="h-4 bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full w-[94%]" />
          </div>
          <span className="text-[11px] text-slate-400 mt-2 block">94% of target cycle achieved</span>
        </div>
      </div>
    </div>
  );
};

export default YieldReport;
