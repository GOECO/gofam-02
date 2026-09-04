import React from 'react';

const CloudDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          Cloud Telemetry &amp; Gateway Nodes
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Edge brokers, MQTT ingest rates, and InfluxDB time-series compression stats
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-5 shadow-sm">
          <span className="text-xs text-slate-400 block mb-1">MQTT Messages Ingested</span>
          <span className="text-3xl font-black font-display text-slate-900 dark:text-white">2.4M / day</span>
          <span className="text-xs text-emerald-500 mt-2 block">99.98% packet delivery</span>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-5 shadow-sm">
          <span className="text-xs text-slate-400 block mb-1">Average Edge Latency</span>
          <span className="text-3xl font-black font-display text-primary">28 ms</span>
          <span className="text-xs text-slate-400 mt-2 block">LoRa Gateway to Cloud</span>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-5 shadow-sm">
          <span className="text-xs text-slate-400 block mb-1">Storage Compression</span>
          <span className="text-3xl font-black font-display text-slate-900 dark:text-white">12.4x</span>
          <span className="text-xs text-slate-400 mt-2 block">Time-series optimized</span>
        </div>
      </div>
    </div>
  );
};

export default CloudDashboard;
