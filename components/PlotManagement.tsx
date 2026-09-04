import React, { useState } from 'react';
import { AppView, Plot } from '../types';
import { farmRepository } from '../repositories/farmRepository';

interface PlotManagementProps {
  farmId: string;
  onBack: () => void;
  onNavigateDetail: (id: string) => void;
  onNavigateTraceability: (id: string) => void;
  onNavigate: (view: AppView, params?: any) => void;
}

const PlotManagement: React.FC<PlotManagementProps> = ({
  farmId,
  onBack,
  onNavigateDetail,
  onNavigateTraceability,
  onNavigate
}) => {
  const [filter, setFilter] = useState<'all' | 'healthy' | 'warning'>('all');
  const farm = farmRepository.getFarmById(farmId) || farmRepository.getAllFarms()[0];
  const plots = farmRepository.getPlotsByFarm(farm.id);

  const filteredPlots = plots.filter((p) => {
    if (filter === 'healthy') return p.healthStatus === 'healthy';
    if (filter === 'warning') return p.healthStatus !== 'healthy';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              Plot & Zone Management
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {farm.name} • {plots.length} Active Greenhouse Zones
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate(AppView.ADD_PLOT, { farmId: farm.id })}
          className="py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow flex items-center justify-center space-x-1.5 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-base">add</span>
          <span>Add New Plot</span>
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex space-x-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
            filter === 'all'
              ? 'bg-primary text-black'
              : 'bg-black/5 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-black/10'
          }`}
        >
          All Plots ({plots.length})
        </button>
        <button
          onClick={() => setFilter('healthy')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
            filter === 'healthy'
              ? 'bg-emerald-500 text-white'
              : 'bg-black/5 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-black/10'
          }`}
        >
          Healthy
        </button>
        <button
          onClick={() => setFilter('warning')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
            filter === 'warning'
              ? 'bg-amber-500 text-white'
              : 'bg-black/5 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-black/10'
          }`}
        >
          Requires Attention
        </button>
      </div>

      {/* Plots Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPlots.map((plot) => (
          <div
            key={plot.id}
            className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm hover:border-primary/50 transition-all flex flex-col justify-between"
          >
            <div className="relative h-40 w-full overflow-hidden">
              <img src={plot.imageUrl} alt={plot.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-3 right-3">
                <span
                  className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase ${
                    plot.healthStatus === 'healthy'
                      ? 'bg-emerald-500 text-white'
                      : 'bg-amber-500 text-white'
                  }`}
                >
                  {plot.healthStatus}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h3 className="text-base font-bold font-display">{plot.name}</h3>
                <p className="text-xs text-white/80">{plot.cropType}</p>
              </div>
            </div>

            <div className="p-4 space-y-4">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-black/5 dark:bg-white/5 rounded-xl p-2">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Moisture</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{plot.soilMoisture}%</span>
                </div>
                <div className="bg-black/5 dark:bg-white/5 rounded-xl p-2">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Temp</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{plot.temperature}°C</span>
                </div>
                <div className="bg-black/5 dark:bg-white/5 rounded-xl p-2">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block">pH Level</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{plot.phLevel}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-black/5 dark:border-white/10">
                <span>Stage: <strong className="text-slate-800 dark:text-slate-200">{plot.currentStage}</strong></span>
                <span>Area: <strong className="text-slate-800 dark:text-slate-200">{plot.areaSqM} m²</strong></span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => onNavigateDetail(plot.id)}
                  className="py-2 px-3 rounded-xl bg-primary/15 hover:bg-primary/25 text-emerald-800 dark:text-primary font-bold text-xs flex items-center justify-center space-x-1"
                >
                  <span className="material-symbols-outlined text-sm">tune</span>
                  <span>Sensor Detail</span>
                </button>
                <button
                  onClick={() => onNavigateTraceability(plot.id)}
                  className="py-2 px-3 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-black/10 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center space-x-1"
                >
                  <span className="material-symbols-outlined text-sm">qr_code_2</span>
                  <span>Trace QR</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlotManagement;
