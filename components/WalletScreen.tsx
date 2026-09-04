import React, { useState } from 'react';

interface WalletScreenProps {
  onNavigateToNFTs: () => void;
}

const WalletScreen: React.FC<WalletScreenProps> = ({ onNavigateToNFTs }) => {
  const [balanceGFM, setBalanceGFM] = useState(4850);
  const [balanceVND, setBalanceVND] = useState(121250000);

  const transactions = [
    { id: 'tx1', type: 'Harvest Dividend', amount: '+350 GFM', date: '2026-09-02', status: 'Completed', icon: 'payments' },
    { id: 'tx2', type: 'Marketplace Payout', amount: '+1,200 GFM', date: '2026-08-28', status: 'Completed', icon: 'storefront' },
    { id: 'tx3', type: 'Drip Nutrient Purchase', amount: '-180 GFM', date: '2026-08-25', status: 'Completed', icon: 'shopping_cart' },
    { id: 'tx4', type: 'Staked Strawberry NFT', amount: '-1,250 GFM', date: '2026-08-20', status: 'Completed', icon: 'token' }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Balance Card */}
      <div className="bg-gradient-to-br from-[#121d14] via-[#0e1810] to-emerald-950 border border-primary/20 rounded-3xl p-6 sm:p-8 text-white relative shadow-premium overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex justify-between items-start relative z-10">
          <div>
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block mb-1">
              GOFAM Agri-Wallet • Polygon Network
            </span>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl sm:text-4xl font-extrabold font-display">
                {balanceGFM.toLocaleString()} GFM
              </span>
            </div>
            <span className="text-xs text-white/60 mt-1 block">
              ≈ {balanceVND.toLocaleString()} VND ($4,850 USD)
            </span>
          </div>

          <button
            onClick={onNavigateToNFTs}
            className="bg-primary/20 hover:bg-primary/30 text-emerald-300 border border-primary/40 px-3 py-1.5 rounded-full text-xs font-bold flex items-center space-x-1"
          >
            <span className="material-symbols-outlined text-sm">token</span>
            <span>View NFT Assets</span>
          </button>
        </div>

        {/* Quick Action Buttons */}
        <div className="grid grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10 text-center relative z-10">
          <button className="flex flex-col items-center group">
            <div className="w-11 h-11 rounded-2xl bg-white/10 group-hover:bg-primary/20 group-hover:text-primary flex items-center justify-center transition-all mb-1.5">
              <span className="material-symbols-outlined text-xl">arrow_upward</span>
            </div>
            <span className="text-xs font-medium text-white/80">Send</span>
          </button>

          <button className="flex flex-col items-center group">
            <div className="w-11 h-11 rounded-2xl bg-white/10 group-hover:bg-primary/20 group-hover:text-primary flex items-center justify-center transition-all mb-1.5">
              <span className="material-symbols-outlined text-xl">arrow_downward</span>
            </div>
            <span className="text-xs font-medium text-white/80">Receive</span>
          </button>

          <button className="flex flex-col items-center group">
            <div className="w-11 h-11 rounded-2xl bg-white/10 group-hover:bg-primary/20 group-hover:text-primary flex items-center justify-center transition-all mb-1.5">
              <span className="material-symbols-outlined text-xl">swap_horiz</span>
            </div>
            <span className="text-xs font-medium text-white/80">Swap</span>
          </button>

          <button className="flex flex-col items-center group">
            <div className="w-11 h-11 rounded-2xl bg-white/10 group-hover:bg-primary/20 group-hover:text-primary flex items-center justify-center transition-all mb-1.5">
              <span className="material-symbols-outlined text-xl">savings</span>
            </div>
            <span className="text-xs font-medium text-white/80">Stake</span>
          </button>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center space-x-2">
          <span className="material-symbols-outlined text-primary">history</span>
          <span>Recent Smart Contract Transactions</span>
        </h2>

        <div className="space-y-3">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between p-3 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-primary/15 text-emerald-600 dark:text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">{tx.icon}</span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">
                    {tx.type}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">{tx.date}</span>
                </div>
              </div>

              <div className="text-right">
                <span
                  className={`text-xs font-black block ${
                    tx.amount.startsWith('+')
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {tx.amount}
                </span>
                <span className="text-[10px] text-emerald-500 font-medium">{tx.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WalletScreen;
