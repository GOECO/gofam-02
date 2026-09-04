import React from 'react';
import { NotificationItem } from '../types';

const mockNotifications: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Optimal Strawberry Ripening Phase',
    message: 'Hydroponic Zone A has achieved 85% full color maturity. Recommended harvest start in 48 hours.',
    type: 'success',
    timestamp: '15 mins ago',
    read: false
  },
  {
    id: 'n2',
    title: 'Moisture Threshold Alert',
    message: 'Bell Pepper Aeroponics C moisture dropped to 48%. Automated drip irrigation pump engaged for 12 minutes.',
    type: 'alert',
    timestamp: '2 hours ago',
    read: false
  },
  {
    id: 'n3',
    title: 'New Harvest Dividend Distributed',
    message: 'Smart contract payout of 350 GFM tokens has been credited to your linked wallet.',
    type: 'info',
    timestamp: '1 day ago',
    read: true
  }
];

const NotificationsScreen: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          System Alerts &amp; Notifications
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Telemetry threshold triggers, AI pathology alerts, and transaction receipts
        </p>
      </div>

      <div className="space-y-3">
        {mockNotifications.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded-2xl border transition-all ${
              !n.read
                ? 'bg-primary/5 border-primary/30 dark:bg-primary/10'
                : 'bg-surface-light dark:bg-surface-dark border-black/5 dark:border-white/10'
            }`}
          >
            <div className="flex items-start space-x-3">
              <span
                className={`material-symbols-outlined text-xl p-2 rounded-xl shrink-0 ${
                  n.type === 'alert'
                    ? 'bg-amber-500/20 text-amber-500'
                    : n.type === 'success'
                    ? 'bg-emerald-500/20 text-emerald-500'
                    : 'bg-blue-500/20 text-blue-500'
                }`}
              >
                {n.type === 'alert' ? 'warning' : n.type === 'success' ? 'check_circle' : 'info'}
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{n.title}</h3>
                  <span className="text-[10px] text-slate-400">{n.timestamp}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {n.message}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsScreen;
