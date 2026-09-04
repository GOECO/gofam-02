import React, { useState } from 'react';
import { Plot } from '../types';
import { farmRepository } from '../repositories/farmRepository';

interface AddPlotScreenProps {
  farmId: string;
  onBack: () => void;
  onFinish: () => void;
}

const AddPlotScreen: React.FC<AddPlotScreenProps> = ({ farmId, onBack, onFinish }) => {
  const [name, setName] = useState('');
  const [cropType, setCropType] = useState('Organic Cherry Tomato');
  const [areaSqM, setAreaSqM] = useState(2400);
  const [currentStage, setCurrentStage] = useState('Germination & Seedling');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPlot: Plot = {
      id: `plot_${Date.now()}`,
      farmId,
      name: name || 'New Greenhouse Zone',
      cropType,
      areaSqM: Number(areaSqM),
      plantingDate: new Date().toISOString().split('T')[0],
      expectedHarvestDate: new Date(Date.now() + 60 * 24 * 3600 * 1000).toISOString().split('T')[0],
      healthStatus: 'healthy',
      soilMoisture: 70,
      temperature: 24.5,
      humidity: 65,
      phLevel: 6.3,
      npk: { n: 120, p: 60, k: 170 },
      currentStage,
      lastInspection: new Date().toISOString().split('T')[0],
      imageUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=600&q=80'
    };
    farmRepository.addPlot(newPlot);
    onFinish();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            Add New Farm Plot
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Provision new IoT sensor zone and telemetry channels
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 space-y-4 shadow-sm">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Plot Name / Zone Identifier
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Hydroponic Butterhead Lettuce Block 3"
            className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Crop Cultivar
            </label>
            <input
              type="text"
              value={cropType}
              onChange={(e) => setCropType(e.target.value)}
              className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Area (Square Meters)
            </label>
            <input
              type="number"
              value={areaSqM}
              onChange={(e) => setAreaSqM(Number(e.target.value))}
              className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Growth Stage
          </label>
          <select
            value={currentStage}
            onChange={(e) => setCurrentStage(e.target.value)}
            className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
          >
            <option>Germination & Seedling</option>
            <option>Vegetative Canopy Growth</option>
            <option>Flowering & Fruit Setting</option>
            <option>Maturation & Ripening</option>
            <option>Ready for Harvest</option>
          </select>
        </div>

        <div className="pt-4 flex justify-end space-x-3">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 rounded-xl border border-black/10 dark:border-white/10 text-xs font-semibold hover:bg-black/5"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow flex items-center space-x-1.5"
          >
            <span className="material-symbols-outlined text-base">check</span>
            <span>Create Plot</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddPlotScreen;
