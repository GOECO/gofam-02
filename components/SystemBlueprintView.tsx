import React from 'react';

const SystemBlueprintView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          GOFAM System Architecture Blueprint
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Full-Stack IoT Edge, AI Multimodal Diagnostics, Cloud Telemetry &amp; Web3 Smart Contract Matrix
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-primary font-bold text-sm">
            <span className="material-symbols-outlined">sensors</span>
            <span>Layer 1: IoT &amp; Physical Sensors</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            LoRaWAN &amp; MQTT gateways reading capacitance soil moisture, leaf wetness, PAR light, ambient temperature, humidity, and substrate NPK/EC every 60 seconds.
          </p>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-emerald-500 font-bold text-sm">
            <span className="material-symbols-outlined">psychology</span>
            <span>Layer 2: AI &amp; Computer Vision</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Gemini Multimodal API combined with lightweight ResNet-50 edge models for real-time foliar pathology identification, brix estimation, and canopy disease segmentation.
          </p>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-blue-500 font-bold text-sm">
            <span className="material-symbols-outlined">cloud</span>
            <span>Layer 3: Cloud &amp; Microservices</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Vite / React frontend paired with TypeScript backend services, InfluxDB timeseries telemetry, and role-based access control (RBAC) across 5 user personas.
          </p>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-purple-500 font-bold text-sm">
            <span className="material-symbols-outlined">token</span>
            <span>Layer 4: Agri-Fintech &amp; Web3</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Polygon blockchain ERC-721 Agri-RWA contracts for harvest revenue distribution, parametric climate insurance, and consumer tree-adoption sponsorships.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SystemBlueprintView;
