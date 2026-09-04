import React from 'react';
import { farmRepository } from '../repositories/farmRepository';

const CropsList: React.FC = () => {
  const plots = farmRepository.getAllPlots();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          Active Crop Cultivars
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Biological growth logs, scheduled harvest dates, and physiological stages
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {plots.map((plot) => (
          <div
            key={plot.id}
            className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-5 shadow-sm space-y-3"
          >
            <div className="flex items-center space-x-3">
              <img
                src={plot.imageUrl}
                alt={plot.name}
                className="w-14 h-14 rounded-xl object-cover"
              />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{plot.cropType}</h3>
                <span className="text-xs text-slate-500 block">{plot.name}</span>
                <span className="text-[10px] font-bold text-emerald-500 uppercase mt-0.5 block">
                  {plot.healthStatus}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs bg-black/5 dark:bg-white/5 rounded-xl p-3">
              <div>
                <span className="text-[10px] text-slate-500 block">Planting Date</span>
                <span className="font-semibold">{plot.plantingDate}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Est. Harvest</span>
                <span className="font-semibold text-primary">{plot.expectedHarvestDate}</span>
              </div>
            </div>

            <div className="text-xs text-slate-600 dark:text-slate-400 flex justify-between items-center">
              <span>Current Stage:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{plot.currentStage}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CropsList;
