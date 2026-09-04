import React from 'react';

interface VRTourScreenProps {
  onBack: () => void;
}

const VRTourScreen: React.FC<VRTourScreenProps> = ({ onBack }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            360° VR Greenhouse Farm Tour
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Interactive virtual reality inspection of high-tech hydroponic benches
          </p>
        </div>
      </div>

      <div className="relative rounded-3xl overflow-hidden aspect-video bg-black shadow-glow border border-primary/30">
        <img
          src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80"
          alt="Greenhouse 360"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px] flex flex-col items-center justify-center text-white space-y-3">
          <div className="w-16 h-16 rounded-full bg-primary/80 text-black flex items-center justify-center shadow-glow cursor-pointer hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-3xl">view_in_ar</span>
          </div>
          <span className="text-sm font-bold">Drag or Tilt Device to Explore 360° Greenhouse</span>
          <span className="text-xs text-white/70">Spatial Audio &amp; Environmental Telemetry Active</span>
        </div>
      </div>
    </div>
  );
};

export default VRTourScreen;
