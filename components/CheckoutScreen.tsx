import React, { useState } from 'react';
import { AppView, CartItem } from '../types';

interface CheckoutScreenProps {
  items: CartItem[];
  onOrderCompleted: () => void;
  onBack: () => void;
}

const CheckoutScreen: React.FC<CheckoutScreenProps> = ({ items, onOrderCompleted, onBack }) => {
  const [address, setAddress] = useState('123 Tran Hung Dao, District 1, Ho Chi Minh City');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'crypto' | 'bank'>('crypto');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const total = subtotal + 30000;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onOrderCompleted();
    }, 1000);
  };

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
            Secure Checkout
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Encrypted blockchain escrow & refrigerated logistics
          </p>
        </div>
      </div>

      <form onSubmit={handlePlaceOrder} className="space-y-4">
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white">
            Delivery Address
          </h3>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            rows={2}
            className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl p-3 text-xs focus:border-primary focus:outline-none"
            required
          />
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold font-display text-slate-900 dark:text-white">
            Payment Method
          </h3>

          <div className="space-y-2">
            <label className="flex items-center justify-between p-3 rounded-2xl border border-black/10 dark:border-white/10 cursor-pointer hover:border-primary/50">
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'crypto'}
                  onChange={() => setPaymentMethod('crypto')}
                  className="accent-primary"
                />
                <div>
                  <span className="text-xs font-bold block text-slate-900 dark:text-white">
                    GFM Agri-Token Escrow (5% Discount)
                  </span>
                  <span className="text-[10px] text-slate-500">Pay directly from GOFAM Wallet</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-primary text-xl">token</span>
            </label>

            <label className="flex items-center justify-between p-3 rounded-2xl border border-black/10 dark:border-white/10 cursor-pointer hover:border-primary/50">
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'bank'}
                  onChange={() => setPaymentMethod('bank')}
                  className="accent-primary"
                />
                <div>
                  <span className="text-xs font-bold block text-slate-900 dark:text-white">
                    VietQR / Bank Transfer
                  </span>
                  <span className="text-[10px] text-slate-500">Instant QR code payment</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-blue-500 text-xl">qr_code</span>
            </label>

            <label className="flex items-center justify-between p-3 rounded-2xl border border-black/10 dark:border-white/10 cursor-pointer hover:border-primary/50">
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="accent-primary"
                />
                <div>
                  <span className="text-xs font-bold block text-slate-900 dark:text-white">
                    Cash on Delivery (COD)
                  </span>
                  <span className="text-[10px] text-slate-500">Pay upon inspecting freshness</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-500 text-xl">local_shipping</span>
            </label>
          </div>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-2">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Total to pay</span>
            <span className="text-base font-bold text-emerald-600 dark:text-primary">
              {total.toLocaleString()} ₫
            </span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 py-3 rounded-2xl bg-primary hover:bg-primary-dark text-black font-bold text-xs sm:text-sm shadow-glow flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <span className="material-symbols-outlined animate-spin text-base">progress_activity</span>
            ) : (
              <>
                <span className="material-symbols-outlined text-base">verified</span>
                <span>Authorize &amp; Complete Order</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutScreen;
