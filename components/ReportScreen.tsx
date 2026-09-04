import React from 'react';

const ReportScreen: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          Agronomic Compliance &amp; Yield Reports
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Exportable PDF/CSV records for VietGAP, GlobalGAP, and Organic Certifying Bodies
        </p>
      </div>

      <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">Available Audit Packages</h2>
        <div className="space-y-2">
          <div className="p-3 bg-black/5 dark:bg-white/5 rounded-2xl flex justify-between items-center text-xs">
            <div>
              <span className="font-bold block text-slate-900 dark:text-white">VietGAP Q3 Comprehensive Audit Dossier</span>
              <span className="text-slate-400">Includes soil heavy metals, water microbial tests, spray logs</span>
            </div>
            <button className="px-3 py-1.5 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold">
              Download PDF
            </button>
          </div>
          <div className="p-3 bg-black/5 dark:bg-white/5 rounded-2xl flex justify-between items-center text-xs">
            <div>
              <span className="font-bold block text-slate-900 dark:text-white">Telemetry &amp; Microclimate Raw Timeseries (CSV)</span>
              <span className="text-slate-400">1-minute interval sensor data for academic researchers</span>
            </div>
            <button className="px-3 py-1.5 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold">
              Export CSV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportScreen;
