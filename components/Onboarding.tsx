import React, { useState } from 'react';

interface OnboardingProps {
  onFinish: () => void;
}

const slides = [
  {
    icon: 'sensors',
    title: 'Precision IoT Monitoring',
    subtitle: 'Real-time telemetry for soil moisture, EC, NPK, temperature, and solar irradiance across all plots.',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: 'neurology',
    title: 'AI Crop Diagnostics',
    subtitle: 'Instant early-stage disease identification and bio-treatment recommendations using edge computer vision.',
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: 'token',
    title: 'Agri-Fintech & Traceability',
    subtitle: 'Transparent farm-to-table QR verification, agricultural asset tokenization, and organic market linkage.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80'
  }
];

const Onboarding: React.FC<OnboardingProps> = ({ onFinish }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      localStorage.setItem('gofam_onboarded', 'true');
      onFinish();
    }
  };

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-[#0a120c] text-white flex flex-col justify-between p-6 max-w-md mx-auto relative">
      {/* Top skip button */}
      <div className="flex justify-between items-center pt-safe">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold tracking-wider text-primary uppercase">GOFAM Platform</span>
        </div>
        <button
          onClick={() => {
            localStorage.setItem('gofam_onboarded', 'true');
            onFinish();
          }}
          className="text-xs text-white/60 hover:text-white px-3 py-1.5 rounded-full border border-white/10"
        >
          Skip
        </button>
      </div>

      {/* Main visual */}
      <div className="my-auto space-y-8 text-center animate-text-fade">
        <div className="relative mx-auto w-64 h-64 rounded-3xl overflow-hidden border border-primary/20 shadow-glow">
          <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a120c] via-transparent to-transparent" />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl bg-[#0a120c]/90 border border-primary/40 flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-primary text-2xl fill-1">{slide.icon}</span>
          </div>
        </div>

        <div className="space-y-3 px-4">
          <h2 className="text-2xl font-bold font-display text-white">{slide.title}</h2>
          <p className="text-white/70 text-sm leading-relaxed">{slide.subtitle}</p>
        </div>
      </div>

      {/* Footer controls */}
      <div className="space-y-6 pb-safe">
        <div className="flex justify-center space-x-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentSlide ? 'w-8 bg-primary' : 'w-2 bg-white/20'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full py-3.5 px-6 rounded-2xl bg-primary hover:bg-primary-dark text-black font-bold text-base shadow-glow flex items-center justify-center space-x-2 transition-all transform active:scale-98"
        >
          <span>{currentSlide === slides.length - 1 ? 'Get Started' : 'Continue'}</span>
          <span className="material-symbols-outlined text-xl">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
