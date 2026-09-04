import React from 'react';

const InvestmentScreen: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          Agri-Fintech Investment Portfolios
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Crowdfunded smart greenhouse infrastructure with automated smart contract dividend payouts
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl fill-1">trending_up</span>
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Active Invested Capital</h3>
            <span className="text-3xl font-black font-display text-primary mt-1 block">$18,400</span>
            <span className="text-xs text-slate-500">Across 3 greenhouse clusters</span>
          </div>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-500 flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl fill-1">savings</span>
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Realized Dividends</h3>
            <span className="text-3xl font-black font-display text-slate-900 dark:text-white mt-1 block">+$3,240</span>
            <span className="text-xs text-emerald-500 font-bold">17.6% Net Annualized Yield</span>
          </div>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-500 flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl fill-1">verified_user</span>
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Climate Insurance Pool</h3>
            <span className="text-3xl font-black font-display text-slate-900 dark:text-white mt-1 block">100%</span>
            <span className="text-xs text-slate-500">Parametric weather hedge protected</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentScreen;
