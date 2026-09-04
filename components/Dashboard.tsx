import React from 'react';
import { AppView, User } from '../types';
import { farmRepository } from '../repositories/farmRepository';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface DashboardProps {
  user: User;
  onNavigate: (view: AppView, params?: any) => void;
  cartCount?: number;
}

const mockYieldData = [
  { month: 'Apr', strawberries: 1200, tomatoes: 2100, projected: 3100 },
  { month: 'May', strawberries: 1450, tomatoes: 2400, projected: 3600 },
  { month: 'Jun', strawberries: 1800, tomatoes: 2800, projected: 4400 },
  { month: 'Jul', strawberries: 2100, tomatoes: 3100, projected: 5000 },
  { month: 'Aug', strawberries: 2400, tomatoes: 3600, projected: 5800 },
  { month: 'Sep (Est)', strawberries: 2900, tomatoes: 4200, projected: 6900 },
];

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate, cartCount = 0 }) => {
  const currentFarmId = user.activeFarmId || 'f1';
  const farm = farmRepository.getFarmById(currentFarmId) || farmRepository.getAllFarms()[0];
  const plots = farmRepository.getPlotsByFarm(farm.id);

  const healthyCount = plots.filter(p => p.healthStatus === 'healthy').length;
  const warningCount = plots.filter(p => p.healthStatus !== 'healthy').length;

  return (
    <div className="space-y-6">
      {/* Top Welcome & Microclimate Bar */}
      <div className="bg-gradient-to-br from-emerald-950/80 via-[#121d14] to-emerald-900/60 border border-primary/20 rounded-3xl p-6 text-white relative overflow-hidden shadow-premium">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-primary text-xs font-semibold uppercase tracking-wider mb-1">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>Edge IoT Node Online • Da Lat Station</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white">
              Xin chào, {user.name} 👋
            </h1>
            <p className="text-white/70 text-sm mt-1">
              {farm.name} — Microclimate conditions optimal for flowering stage.
            </p>
          </div>

          {/* Quick Weather Capsule */}
          <div className="flex items-center space-x-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3 sm:px-4 self-start md:self-auto">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-2xl fill-1">sunny</span>
            </div>
            <div>
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl font-black font-display text-white">24.2°C</span>
                <span className="text-xs text-white/60">Da Lat</span>
              </div>
              <div className="flex items-center space-x-2 text-[11px] text-white/70">
                <span>💧 68% Hum</span>
                <span>•</span>
                <span>☀️ 820 W/m²</span>
              </div>
            </div>
          </div>
        </div>

        {/* Real-time KPI summary tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10">
          <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
            <span className="text-[11px] text-white/60 block">Monitored Area</span>
            <span className="text-xl font-bold text-white mt-0.5 block">{farm.areaHectares} ha</span>
            <span className="text-[10px] text-emerald-400 font-medium">100% telemetry coverage</span>
          </div>

          <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
            <span className="text-[11px] text-white/60 block">Active Plots</span>
            <div className="flex items-baseline space-x-1 mt-0.5">
              <span className="text-xl font-bold text-white">{plots.length}</span>
              <span className="text-xs text-emerald-400 font-medium">({healthyCount} Optimal)</span>
            </div>
            <span className="text-[10px] text-amber-400 font-medium">{warningCount} Attention needed</span>
          </div>

          <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
            <span className="text-[11px] text-white/60 block">AI Vision Scans</span>
            <span className="text-xl font-bold text-white mt-0.5 block">142</span>
            <span className="text-[10px] text-primary font-medium">98.4% Accuracy</span>
          </div>

          <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
            <span className="text-[11px] text-white/60 block">Estimated Harvest</span>
            <span className="text-xl font-bold text-white mt-0.5 block">6,900 kg</span>
            <span className="text-[10px] text-emerald-400 font-medium">+18% vs last cycle</span>
          </div>
        </div>
      </div>

      {/* Quick Access Action Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
        <button
          onClick={() => onNavigate(AppView.AI_DIAGNOSIS)}
          className="bg-surface-light dark:bg-surface-dark border border-primary/30 p-3.5 rounded-2xl hover:border-primary transition-all text-left flex flex-col justify-between group shadow-sm hover:shadow-glow"
        >
          <div className="w-10 h-10 rounded-xl bg-primary/15 text-emerald-700 dark:text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl fill-1">photo_camera</span>
          </div>
          <div className="mt-3">
            <span className="text-xs font-bold block text-slate-800 dark:text-white">AI Crop Scan</span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">Diagnose diseases</span>
          </div>
        </button>

        <button
          onClick={() => onNavigate(AppView.AI_ASSISTANT)}
          className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 p-3.5 rounded-2xl hover:border-primary/50 transition-all text-left flex flex-col justify-between group shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl fill-1">smart_toy</span>
          </div>
          <div className="mt-3">
            <span className="text-xs font-bold block text-slate-800 dark:text-white">AI Agronomist</span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">Advisory chat</span>
          </div>
        </button>

        <button
          onClick={() => onNavigate(AppView.PLOT_MANAGEMENT)}
          className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 p-3.5 rounded-2xl hover:border-primary/50 transition-all text-left flex flex-col justify-between group shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl fill-1">grid_view</span>
          </div>
          <div className="mt-3">
            <span className="text-xs font-bold block text-slate-800 dark:text-white">Manage Plots</span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">{plots.length} Active zones</span>
          </div>
        </button>

        <button
          onClick={() => onNavigate(AppView.MARKETPLACE)}
          className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 p-3.5 rounded-2xl hover:border-primary/50 transition-all text-left flex flex-col justify-between group shadow-sm relative"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl fill-1">storefront</span>
          </div>
          {cartCount > 0 && (
            <span className="absolute top-2 right-2 bg-primary text-black text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
          <div className="mt-3">
            <span className="text-xs font-bold block text-slate-800 dark:text-white">Marketplace</span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">Direct sales</span>
          </div>
        </button>

        <button
          onClick={() => onNavigate(AppView.VR_TOUR)}
          className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 p-3.5 rounded-2xl hover:border-primary/50 transition-all text-left flex flex-col justify-between group shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl fill-1">view_in_ar</span>
          </div>
          <div className="mt-3">
            <span className="text-xs font-bold block text-slate-800 dark:text-white">VR 360° Tour</span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">Virtual inspection</span>
          </div>
        </button>

        <button
          onClick={() => onNavigate(AppView.NFT_GALLERY)}
          className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 p-3.5 rounded-2xl hover:border-primary/50 transition-all text-left flex flex-col justify-between group shadow-sm"
        >
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl fill-1">token</span>
          </div>
          <div className="mt-3">
            <span className="text-xs font-bold block text-slate-800 dark:text-white">Agri Assets</span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">Tokenized crops</span>
          </div>
        </button>
      </div>

      {/* Main Grid: Active Plots + Yield Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Plots List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <span className="material-symbols-outlined text-primary text-xl fill-1">potted_plant</span>
              <h2 className="text-lg font-bold font-display text-slate-900 dark:text-white">Active Farm Plots</h2>
            </div>
            <button
              onClick={() => onNavigate(AppView.ADD_PLOT)}
              className="text-xs font-bold text-emerald-600 dark:text-primary hover:underline flex items-center space-x-1"
            >
              <span className="material-symbols-outlined text-sm">add_circle</span>
              <span>New Plot</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {plots.map((plot) => (
              <div
                key={plot.id}
                onClick={() => onNavigate(AppView.AREA_DETAIL, { plotId: plot.id })}
                className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-4 hover:border-primary/50 transition-all cursor-pointer shadow-sm group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex space-x-3">
                    <img
                      src={plot.imageUrl}
                      alt={plot.name}
                      className="w-14 h-14 rounded-xl object-cover ring-1 ring-black/10 dark:ring-white/10"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                        {plot.name}
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400 block mt-0.5">
                        {plot.cropType}
                      </span>
                      <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                        {plot.currentStage}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      plot.healthStatus === 'healthy'
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {plot.healthStatus}
                  </span>
                </div>

                {/* IoT telemetry micro-indicators */}
                <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-black/5 dark:border-white/10 text-center">
                  <div className="bg-black/5 dark:bg-white/5 rounded-xl p-2">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Moisture</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-white">{plot.soilMoisture}%</span>
                  </div>
                  <div className="bg-black/5 dark:bg-white/5 rounded-xl p-2">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Temp</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-white">{plot.temperature}°C</span>
                  </div>
                  <div className="bg-black/5 dark:bg-white/5 rounded-xl p-2">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">pH Level</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-white">{plot.phLevel}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: AI Insights & Yield Projections */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="material-symbols-outlined text-primary text-xl fill-1">trending_up</span>
            <h2 className="text-lg font-bold font-display text-slate-900 dark:text-white">Yield Forecast</h2>
          </div>

          <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-4 shadow-sm">
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockYieldData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorStrawberries" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#13ec49" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#13ec49" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#33333320" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="projected"
                    stroke="#13ec49"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorStrawberries)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-between text-xs pt-3 border-t border-black/5 dark:border-white/10 text-slate-500 dark:text-slate-400">
              <span>Target Yield: 6.9 Tons</span>
              <span className="text-emerald-500 font-bold">+15.2% YoY</span>
            </div>
          </div>

          {/* AI Agronomist Tip Card */}
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4">
            <div className="flex items-center space-x-2 text-emerald-700 dark:text-emerald-400 text-xs font-bold mb-1">
              <span className="material-symbols-outlined text-base">psychology</span>
              <span>Agronomist Recommendation</span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              Hydroponic Zone A shows slightly elevated humidity (68%). Schedule 15 minutes of forced ventilation between 13:00-14:00 to prevent botrytis cinerea.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
