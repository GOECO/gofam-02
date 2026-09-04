import React from 'react';

const AdoptionDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          Adopt-a-Farm-Plot &amp; Plant Sponsoring
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Direct consumer patronage: Sponsor an organic strawberry row or coffee tree and receive fresh quarterly harvest boxes
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl overflow-hidden shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80"
            alt="Adopted Strawberry Row"
            className="w-full h-52 object-cover"
          />
          <div className="p-6 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">
                Strawberry Row #12 (Zone A)
              </h3>
              <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
                Active Sponsorship
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Sponsored by: Sarah Connor • Next scheduled harvest box shipment: Sept 18, 2026 (approx 3.5 kg fresh berries)
            </p>
            <div className="flex space-x-2 pt-2">
              <button className="flex-1 py-2 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow">
                Watch Live Camera
              </button>
              <button className="px-4 py-2 rounded-xl border border-black/10 dark:border-white/10 text-xs font-semibold">
                View Soil Logs
              </button>
            </div>
          </div>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl overflow-hidden shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80"
            alt="Adopted Coffee Tree"
            className="w-full h-52 object-cover"
          />
          <div className="p-6 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">
                Heritage Bourbon Arabica Tree #42
              </h3>
              <span className="text-xs font-bold text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full">
                Available to Adopt
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Located at Highland Organic Hub, 1550m elevation. Includes custom laser-engraved wooden name plaque and 5kg roasted specialty beans.
            </p>
            <div className="pt-2">
              <button className="w-full py-2 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow">
                Adopt this Tree (1,500,000 ₫/year)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdoptionDashboard;
