import React, { useState } from 'react';
import { Worker } from '../types';

interface WorkerManagementProps {
  onBack: () => void;
}

const mockWorkers: Worker[] = [
  {
    id: 'w1',
    name: 'Pham Minh Tuan',
    role: 'Irrigation & Sensor Technician',
    farmId: 'f1',
    phone: '+84 988 123 456',
    status: 'on_duty',
    checkInTime: '07:15 AM',
    tasksCount: 4,
    performanceRating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'w2',
    name: 'Nguyen Thi Huong',
    role: 'Greenhouse Harvest Lead',
    farmId: 'f1',
    phone: '+84 977 456 789',
    status: 'on_duty',
    checkInTime: '07:30 AM',
    tasksCount: 6,
    performanceRating: 5.0,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'w3',
    name: 'Doan Van Binh',
    role: 'Pest Scouting & Biocontrol Specialist',
    farmId: 'f1',
    phone: '+84 933 789 012',
    status: 'on_duty',
    checkInTime: '08:00 AM',
    tasksCount: 3,
    performanceRating: 4.8,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
  }
];

const WorkerManagement: React.FC<WorkerManagementProps> = ({ onBack }) => {
  const [workers] = useState<Worker[]>(mockWorkers);

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            Field Labor &amp; Workforce Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time biometric/RFID attendance, assigned greenhouse tasks, and safety certifications
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {workers.map((w) => (
          <div
            key={w.id}
            className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-5 shadow-sm space-y-4"
          >
            <div className="flex items-center space-x-3">
              <img src={w.avatar} alt={w.name} className="w-14 h-14 rounded-2xl object-cover ring-2 ring-primary/40" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{w.name}</h3>
                <span className="text-xs text-slate-500 block">{w.role}</span>
                <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-500 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Checked In ({w.checkInTime})</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs bg-black/5 dark:bg-white/5 rounded-2xl p-3 text-center">
              <div>
                <span className="text-[10px] text-slate-500 block">Today's Tasks</span>
                <span className="font-bold">{w.tasksCount} Assigned</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Safety Rating</span>
                <span className="font-bold text-emerald-500">★ {w.performanceRating}</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-xs text-slate-500 pt-2 border-t border-black/5 dark:border-white/10">
              <span>{w.phone}</span>
              <button className="text-emerald-600 dark:text-primary font-bold">Assign Task</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkerManagement;
