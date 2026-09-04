import React, { useState } from 'react';
import { AIDiagnosisRecord } from '../types';
import { geminiService } from '../services/geminiService';

interface AICameraUploadProps {
  onAnalyzed: (record: AIDiagnosisRecord) => void;
  onViewHistory: () => void;
  onBack: () => void;
}

const samplePlants = [
  { name: 'Japanese Strawberry (Sachinoka)', img: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80' },
  { name: 'Sweet Cherry Tomato', img: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80' },
  { name: 'Red Flesh Pitahaya', img: 'https://images.unsplash.com/photo-1527325678964-54921661f888?auto=format&fit=crop&w=600&q=80' },
  { name: 'Highland Arabica Coffee', img: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=600&q=80' },
];

const AICameraUpload: React.FC<AICameraUploadProps> = ({ onAnalyzed, onViewHistory, onBack }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [plantName, setPlantName] = useState('Japanese Strawberry');
  const [isScanning, setIsScanning] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStartAnalysis = async () => {
    setIsScanning(true);
    try {
      const record = await geminiService.analyzePlantImage(
        selectedImage || samplePlants[0].img,
        plantName
      );
      // save to local storage history
      try {
        const historyStr = localStorage.getItem('gofam_ai_records') || '[]';
        const history: AIDiagnosisRecord[] = JSON.parse(historyStr);
        localStorage.setItem('gofam_ai_records', JSON.stringify([record, ...history]));
      } catch (e) {
        console.error('History save error', e);
      }
      setTimeout(() => {
        setIsScanning(false);
        onAnalyzed(record);
      }, 900);
    } catch (e) {
      console.error(e);
      setIsScanning(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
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
            <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              AI Crop Disease Diagnosis
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Multimodal Vision & Agronomy Knowledge Engine
            </p>
          </div>
        </div>

        <button
          onClick={onViewHistory}
          className="text-xs font-semibold px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 flex items-center space-x-1"
        >
          <span className="material-symbols-outlined text-sm">history</span>
          <span>Scan Logs</span>
        </button>
      </div>

      {/* Upload or Capture Box */}
      <div className="bg-surface-light dark:bg-surface-dark border-2 border-dashed border-primary/30 rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden">
        {selectedImage ? (
          <div className="space-y-4">
            <div className="relative mx-auto max-h-72 w-full max-w-sm rounded-2xl overflow-hidden shadow-lg border border-black/10 dark:border-white/10">
              <img src={selectedImage} alt="Uploaded foliage" className="w-full h-auto object-cover" />
              {isScanning && (
                <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px] flex flex-col items-center justify-center text-emerald-950 font-bold">
                  <div className="w-full h-1 bg-primary absolute top-0 animate-scan-line shadow-glow" />
                  <span className="bg-black/80 text-primary text-xs px-3 py-1.5 rounded-full border border-primary/40 animate-pulse">
                    Running ResNet-50 & Gemini Analysis...
                  </span>
                </div>
              )}
            </div>

            <div className="flex justify-center space-x-3">
              <button
                onClick={() => setSelectedImage(null)}
                disabled={isScanning}
                className="px-4 py-2 text-xs rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5"
              >
                Change Photo
              </button>
              <button
                onClick={handleStartAnalysis}
                disabled={isScanning}
                className="px-6 py-2 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow flex items-center space-x-2"
              >
                <span className="material-symbols-outlined text-sm">neurology</span>
                <span>{isScanning ? 'Analyzing Crop...' : 'Analyze Pathology'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/15 text-emerald-600 dark:text-primary mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl fill-1">add_a_photo</span>
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Upload or Take Foliage Photo
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                Snap a clear, well-lit photo of leaf discoloration, lesions, stem spots, or pest clusters.
              </p>
            </div>

            <label className="inline-flex cursor-pointer px-6 py-3 rounded-2xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow items-center space-x-2">
              <span className="material-symbols-outlined text-base">upload_file</span>
              <span>Choose Image from Device</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        )}
      </div>

      {/* Preset Reference Plants for Quick Testing */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Or Quick Test with Field Specimens
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {samplePlants.map((plant, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedImage(plant.img);
                setPlantName(plant.name);
              }}
              className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 p-2.5 rounded-2xl hover:border-primary/50 text-left transition-all group"
            >
              <img
                src={plant.img}
                alt={plant.name}
                className="w-full h-24 rounded-xl object-cover mb-2 group-hover:scale-105 transition-transform"
              />
              <span className="text-xs font-bold text-slate-800 dark:text-white line-clamp-1">
                {plant.name}
              </span>
              <span className="text-[10px] text-primary block mt-0.5">Click to test</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AICameraUpload;
