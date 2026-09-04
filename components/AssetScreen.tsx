import React from 'react';

const AssetScreen: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          Farm Hardware &amp; IoT Equipment Fleet
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Sensor telemetry nodes, automated dosing stations, and fertigation pumps
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-bold text-primary block mb-1">NODE-ESP32-A1</span>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">LoRa Soil Sensor Cluster</h4>
          <span className="text-xs text-emerald-500 block mt-2">● Online • Battery 94%</span>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-bold text-primary block mb-1">PUMP-VENTURI-02</span>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Automatic Fertigation Injector</h4>
          <span className="text-xs text-emerald-500 block mt-2">● Online • Flow 24 L/min</span>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-bold text-primary block mb-1">WEATHER-STN-DL</span>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Greenhouse Roof Weather Station</h4>
          <span className="text-xs text-emerald-500 block mt-2">● Online • Solar Powered</span>
        </div>
      </div>
    </div>
  );
};

export default AssetScreen;
