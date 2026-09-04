import React, { useEffect } from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 1800);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="min-h-screen bg-[#0a120c] flex flex-col items-center justify-center p-6 text-white relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 flex flex-col items-center text-center space-y-6 animate-text-fade">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-primary-dark via-primary to-emerald-400 p-0.5 shadow-glow flex items-center justify-center animate-pulse-slow">
          <div className="w-full h-full bg-[#0a120c] rounded-[22px] flex items-center justify-center">
            <span className="material-symbols-outlined text-5xl text-primary fill-1">potted_plant</span>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight font-display bg-gradient-to-r from-white via-emerald-100 to-primary bg-clip-text text-transparent">
            GOFAM AI
          </h1>
          <p className="text-emerald-400/80 text-sm font-medium tracking-wide uppercase">
            Autonomous Smart Agriculture Platform
          </p>
        </div>

        <div className="w-48 h-1.5 bg-white/10 rounded-full overflow-hidden mt-4">
          <div className="w-full h-full bg-primary animate-[marquee_1.8s_ease-in-out_infinite] origin-left" />
        </div>

        <p className="text-xs text-emerald-500/60 font-mono">v3.8 • IoT Cloud & Vision Core Connected</p>
      </div>
    </div>
  );
};

export default SplashScreen;
