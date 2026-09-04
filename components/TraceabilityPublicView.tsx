import React from 'react';

const TraceabilityPublicView: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-3 py-1 rounded-full inline-block">
          BLOCKCHAIN CERTIFIED PROVENANCE
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white">
          VietGAP Batch Verification
        </h1>
        <p className="text-xs text-slate-500">Certificate ID: DL-2026-VGAP-991 • Polygon Block #48192019</p>
      </div>

      <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-6">
        <div className="flex items-center space-x-4">
          <img
            src="https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=200&q=80"
            alt="Produce"
            className="w-20 h-20 rounded-2xl object-cover"
          />
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Da Lat Sachinoka Japanese Strawberries
            </h3>
            <span className="text-xs text-slate-500 block">Harvested: Sept 02, 2026 at 06:30 AM</span>
            <span className="text-xs text-emerald-500 font-bold block mt-1">✓ 100% Pesticide-Free Residue Test Passed</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="border-l-2 border-primary/40 pl-4 ml-3 space-y-4 text-xs">
          <div>
            <span className="font-bold text-slate-900 dark:text-white block">Step 1: Seedling &amp; Tissue Culture</span>
            <span className="text-slate-500">Imported certified virus-free runners planted on July 10, 2026</span>
          </div>
          <div>
            <span className="font-bold text-slate-900 dark:text-white block">Step 2: IoT Controlled Fertigation</span>
            <span className="text-slate-500">Continuous EC &amp; pH monitoring via LoRa sensor nodes</span>
          </div>
          <div>
            <span className="font-bold text-slate-900 dark:text-white block">Step 3: Biological Pest Management</span>
            <span className="text-slate-500">Zero synthetic agrochemicals; predatory mites and neem extracts</span>
          </div>
          <div>
            <span className="font-bold text-slate-900 dark:text-white block">Step 4: Rapid Cold Chain Packing</span>
            <span className="text-slate-500">Cooled to 2°C within 45 minutes of field harvest</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TraceabilityPublicView;
