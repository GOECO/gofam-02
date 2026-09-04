import React, { useState } from 'react';
import { Plot } from '../types';

interface AreaDetailProps {
  plot: Plot;
  onBack: () => void;
}

const AreaDetail: React.FC<AreaDetailProps> = ({ plot, onBack }) => {
  const [irrigationOn, setIrrigationOn] = useState(false);
  const [mistingOn, setMistingOn] = useState(false);
  const [fanSpeed, setFanSpeed] = useState(70);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
                {plot.name}
              </h1>
              <span
                className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                  plot.healthStatus === 'healthy'
                    ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                    : 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
                }`}
              >
                {plot.healthStatus}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {plot.cropType} • Stage: {plot.currentStage} • Area: {plot.areaSqM} m²
            </p>
          </div>
        </div>
      </div>

      {/* Sensor Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-4 shadow-sm">
          <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Soil Moisture</span>
            <span className="material-symbols-outlined text-primary text-xl">water_drop</span>
          </div>
          <span className="text-3xl font-black font-display text-slate-900 dark:text-white">
            {plot.soilMoisture}%
          </span>
          <span className="text-[11px] text-emerald-500 block mt-1">Target range: 65 - 75%</span>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-4 shadow-sm">
          <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Canopy Temp</span>
            <span className="material-symbols-outlined text-amber-500 text-xl">thermostat</span>
          </div>
          <span className="text-3xl font-black font-display text-slate-900 dark:text-white">
            {plot.temperature}°C
          </span>
          <span className="text-[11px] text-emerald-500 block mt-1">Target range: 22 - 26°C</span>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-4 shadow-sm">
          <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Humidity</span>
            <span className="material-symbols-outlined text-blue-500 text-xl">humidity_mid</span>
          </div>
          <span className="text-3xl font-black font-display text-slate-900 dark:text-white">
            {plot.humidity}%
          </span>
          <span className="text-[11px] text-slate-400 block mt-1">VPD: 1.15 kPa</span>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-4 shadow-sm">
          <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Substrate pH</span>
            <span className="material-symbols-outlined text-purple-500 text-xl">science</span>
          </div>
          <span className="text-3xl font-black font-display text-slate-900 dark:text-white">
            {plot.phLevel}
          </span>
          <span className="text-[11px] text-emerald-500 block mt-1">Optimal nutrient absorption</span>
        </div>
      </div>

      {/* IoT Actuators & Automation Controls */}
      <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
          <span className="material-symbols-outlined text-primary">valve</span>
          <span>Greenhouse Actuators & Relay Control</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-black/5 dark:bg-white/5 rounded-2xl p-4 flex items-center justify-between">
            <div>
              <span className="text-sm font-bold block text-slate-900 dark:text-white">Precision Drip</span>
              <span className="text-xs text-slate-500">Sub-surface valve #1</span>
            </div>
            <button
              onClick={() => setIrrigationOn(!irrigationOn)}
              className={`w-12 h-7 rounded-full p-1 transition-colors duration-200 ${
                irrigationOn ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform duration-200 ${
                  irrigationOn ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="bg-black/5 dark:bg-white/5 rounded-2xl p-4 flex items-center justify-between">
            <div>
              <span className="text-sm font-bold block text-slate-900 dark:text-white">Ultrasonic Misting</span>
              <span className="text-xs text-slate-500">Humidification canopy</span>
            </div>
            <button
              onClick={() => setMistingOn(!mistingOn)}
              className={`w-12 h-7 rounded-full p-1 transition-colors duration-200 ${
                mistingOn ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform duration-200 ${
                  mistingOn ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="bg-black/5 dark:bg-white/5 rounded-2xl p-4 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-white">Exhaust Fan Speed</span>
              <span className="font-mono text-primary">{fanSpeed}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={fanSpeed}
              onChange={(e) => setFanSpeed(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AreaDetail;
