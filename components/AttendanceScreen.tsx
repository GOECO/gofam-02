import React from 'react';

const AttendanceScreen: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          Digital Farm Attendance &amp; Shift Log
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          RFID and GPS check-ins for field operators and harvest teams
        </p>
      </div>

      <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Today's Shift Roster (18 Active Personnel)</h2>
          <span className="text-xs text-emerald-500 font-bold">100% Present</span>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          All workers checked in through geolocation geofencing at Farm Alpha entrance gates.
        </p>
      </div>
    </div>
  );
};

export default AttendanceScreen;
