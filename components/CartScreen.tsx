import React from 'react';
import { AppView, CartItem } from '../types';

interface CartScreenProps {
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onNavigate: (view: AppView, params?: any) => void;
  onClearCart?: () => void;
}

const CartScreen: React.FC<CartScreenProps> = ({ items, onUpdateQty, onNavigate }) => {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = items.length > 0 ? 30000 : 0;
  const total = subtotal + shipping;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <button
          onClick={() => onNavigate(AppView.MARKETPLACE)}
          className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            Your Shopping Cart
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {items.length} items from certified organic smart farms
          </p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-12 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-center mx-auto text-slate-400">
            <span className="material-symbols-outlined text-3xl">remove_shopping_cart</span>
          </div>
          <h3 className="text-base font-bold text-slate-800 dark:text-white">Your cart is empty</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Explore our fresh organic harvest and specialty farm crops directly from growers.
          </p>
          <button
            onClick={() => onNavigate(AppView.MARKETPLACE)}
            className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow"
          >
            Go to Marketplace
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-4 sm:p-6 shadow-sm divide-y divide-black/5 dark:divide-white/10">
            {items.map((item) => (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</h4>
                    <span className="text-xs text-slate-500 block">{item.seller}</span>
                    <span className="text-xs font-bold text-primary mt-1 block">
                      {item.price.toLocaleString()} ₫
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onUpdateQty(item.productId, -1)}
                    className="w-8 h-8 rounded-lg bg-black/5 dark:bg-white/10 flex items-center justify-center font-bold text-xs"
                  >
                    -
                  </button>
                  <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQty(item.productId, 1)}
                    className="w-8 h-8 rounded-lg bg-black/5 dark:bg-white/10 flex items-center justify-center font-bold text-xs"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 space-y-3 shadow-sm">
            <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>Subtotal</span>
              <span>{subtotal.toLocaleString()} ₫</span>
            </div>
            <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>Cold-chain Eco Shipping</span>
              <span>{shipping.toLocaleString()} ₫</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-white pt-2 border-t border-black/5 dark:border-white/10">
              <span>Total Amount</span>
              <span className="text-emerald-600 dark:text-primary font-display font-extrabold text-base">
                {total.toLocaleString()} ₫
              </span>
            </div>

            <button
              onClick={() => onNavigate(AppView.CHECKOUT)}
              className="w-full mt-4 py-3 rounded-2xl bg-primary hover:bg-primary-dark text-black font-bold text-sm shadow-glow flex items-center justify-center space-x-2"
            >
              <span>Proceed to Checkout</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartScreen;
