import React from 'react';

interface OrderHistoryScreenProps {
  onBack: () => void;
}

const mockOrders = [
  {
    id: 'ORD-98214',
    date: '2026-09-02',
    total: 390000,
    status: 'Delivered',
    items: ['VietGAP Da Lat Japanese Strawberries (500g)', 'Chocolate Cherry Tomatoes (1kg)'],
    traceCode: 'TRACE-VN-98214'
  },
  {
    id: 'ORD-94112',
    date: '2026-08-25',
    total: 240000,
    status: 'Delivered',
    items: ['Highland Specialty Roasted Arabica Beans (250g)'],
    traceCode: 'TRACE-VN-94112'
  }
];

const OrderHistoryScreen: React.FC<OrderHistoryScreenProps> = ({ onBack }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            Order &amp; Harvest Deliveries
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Track refrigerated shipments and download digital provenance certificates
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {mockOrders.map((ord) => (
          <div
            key={ord.id}
            className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-5 shadow-sm space-y-3"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono font-bold text-primary">{ord.id}</span>
                <span className="text-xs text-slate-400 block mt-0.5">{ord.date}</span>
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 uppercase">
                {ord.status}
              </span>
            </div>

            <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
              {ord.items.map((it, idx) => (
                <li key={idx} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between pt-3 border-t border-black/5 dark:border-white/10 text-xs">
              <span className="font-bold text-slate-900 dark:text-white">
                Total: {ord.total.toLocaleString()} ₫
              </span>
              <button className="text-emerald-600 dark:text-primary font-bold flex items-center space-x-1">
                <span className="material-symbols-outlined text-sm">qr_code</span>
                <span>Provenance QR</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistoryScreen;
