import React, { useState } from 'react';

const AILiveCamera: React.FC = () => {
  const [activeCam, setActiveCam] = useState<'cam1' | 'cam2'>('cam1');
  const [streamActive, setStreamActive] = useState(true);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            Live Greenhouse Camera
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time RTSP/WebRTC Edge Vision Stream & Object Detection
          </p>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={() => setActiveCam('cam1')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
              activeCam === 'cam1' ? 'bg-primary text-black' : 'bg-black/5 dark:bg-white/10'
            }`}
          >
            Zone A Cam
          </button>
          <button
            onClick={() => setActiveCam('cam2')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
              activeCam === 'cam2' ? 'bg-primary text-black' : 'bg-black/5 dark:bg-white/10'
            }`}
          >
            Zone B Cam
          </button>
        </div>
      </div>

      <div className="relative rounded-3xl overflow-hidden bg-black aspect-video border border-primary/30 shadow-glow">
        <img
          src={
            activeCam === 'cam1'
              ? 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80'
              : 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=1200&q=80'
          }
          alt="Live Greenhouse Stream"
          className="w-full h-full object-cover opacity-90"
        />

        {/* HUD Overlay */}
        <div className="absolute inset-0 p-4 flex flex-col justify-between pointer-events-none">
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-white text-xs">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <span className="font-mono font-bold">REC • LIVE 1080p 30fps</span>
            </div>

            <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-emerald-400 text-xs font-mono">
              YOLOv8 Edge Detection: Active
            </div>
          </div>

          {/* Simulated bounding boxes */}
          <div className="absolute top-1/3 left-1/4 border-2 border-primary bg-primary/10 w-28 h-28 rounded-lg">
            <span className="bg-primary text-black text-[10px] font-bold px-1 rounded-sm absolute -top-5 left-0">
              Strawberry: 96%
            </span>
          </div>

          <div className="flex justify-between items-end text-white text-xs bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 -m-4">
            <span>Camera ID: GOFAM-CAM-{activeCam.toUpperCase()}</span>
            <span>Latency: 42ms • Bitrate: 4.8 Mbps</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AILiveCamera;
