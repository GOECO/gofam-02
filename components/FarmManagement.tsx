import React from 'react';
import { AppView, User } from '../types';
import { farmRepository } from '../repositories/farmRepository';

interface FarmManagementProps {
  user: User;
  onNavigate: (view: AppView, params?: any) => void;
}

const FarmManagement: React.FC<FarmManagementProps> = ({ user, onNavigate }) => {
  const farms = farmRepository.getAllFarms();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            Multi-Site Farm Facilities
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Centrally monitor regional smart greenhouses, orchards, and high-tech agricultural clusters
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {farms.map((farm) => {
          const plots = farmRepository.getPlotsByFarm(farm.id);
          return (
            <div
              key={farm.id}
              className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl overflow-hidden shadow-sm hover:border-primary/50 transition-all flex flex-col justify-between"
            >
              <div className="relative h-48">
                <img src={farm.imageUrl} alt={farm.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                      farm.status === 'active'
                        ? 'bg-emerald-500 text-white'
                        : 'bg-amber-500 text-white'
                    }`}
                  >
                    {farm.status}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[11px] text-primary font-bold block">{farm.location}</span>
                  <h3 className="text-base font-bold font-display leading-snug">{farm.name}</h3>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {farm.description}
                </p>

                <div className="grid grid-cols-2 gap-2 bg-black/5 dark:bg-white/5 rounded-2xl p-3 text-center text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Total Area</span>
                    <span className="font-bold text-slate-900 dark:text-white">{farm.areaHectares} Hectares</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Monitored Zones</span>
                    <span className="font-bold text-slate-900 dark:text-white">{plots.length} Plots</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Manager: <strong className="text-slate-800 dark:text-slate-200">{farm.managerName}</strong></span>
                  <span>Est: {farm.establishedYear}</span>
                </div>

                <button
                  onClick={() => onNavigate(AppView.PLOT_MANAGEMENT, { farmId: farm.id })}
                  className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow flex items-center justify-center space-x-1"
                >
                  <span>Open Farm Dashboard</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FarmManagement;
