import React, { useState } from 'react';
import { AppView, User } from '../types';
import { farmRepository } from '../repositories/farmRepository';

interface LayoutProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  user: User | null;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentView, setView, user, children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const farms = farmRepository.getAllFarms();
  const currentFarm = farms.find(f => f.id === user?.activeFarmId) || farms[0];

  const navItems = [
    { view: AppView.DASHBOARD, label: 'Home', icon: 'dashboard' },
    { view: AppView.PLOT_MANAGEMENT, label: 'Plots', icon: 'grid_view' },
    { view: AppView.AI_DIAGNOSIS, label: 'AI Scan', icon: 'photo_camera' },
    { view: AppView.MARKETPLACE, label: 'Market', icon: 'storefront' },
    { view: AppView.WALLET, label: 'Assets', icon: 'account_balance_wallet' },
  ];

  const secondaryMenu = [
    { view: AppView.AI_ASSISTANT, label: 'AI Agronomist Chat', icon: 'smart_toy' },
    { view: AppView.FARM_MANAGEMENT, label: 'Farm Multi-Site', icon: 'domain' },
    { view: AppView.TASKS, label: 'Farm Tasks', icon: 'checklist' },
    { view: AppView.WORKER_MANAGEMENT, label: 'Labor & Attendance', icon: 'badge' },
    { view: AppView.WAREHOUSE, label: 'Inventory & Seeds', icon: 'inventory_2' },
    { view: AppView.NFT_GALLERY, label: 'Crop NFT Registry', icon: 'token' },
    { view: AppView.ESG_ANALYTICS, label: 'ESG & Carbon Footprint', icon: 'eco' },
    { view: AppView.YIELD_REPORT, label: 'Yield Analytics', icon: 'analytics' },
    { view: AppView.FORUM, label: 'Agri Community Forum', icon: 'forum' },
    { view: AppView.VR_TOUR, label: '360° VR Farm Tour', icon: 'view_in_ar' },
    { view: AppView.ADMIN, label: 'System Admin Panel', icon: 'admin_panel_settings' },
    { view: AppView.SYSTEM_BLUEPRINT, label: 'Architecture Blueprint', icon: 'schema' },
    { view: AppView.TEST_RUNNER, label: 'Automated Test Suite', icon: 'check_circle' },
  ];

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md border-b border-black/5 dark:border-white/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setView(AppView.DASHBOARD)}
            className="flex items-center space-x-2.5 focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-dark to-primary flex items-center justify-center shadow-glow">
              <span className="material-symbols-outlined text-black text-xl fill-1">potted_plant</span>
            </div>
            <div className="text-left hidden sm:block">
              <span className="font-display font-black text-base tracking-tight bg-gradient-to-r from-emerald-600 to-primary-dark dark:from-emerald-400 dark:to-primary bg-clip-text text-transparent">
                GOFAM AI
              </span>
              <span className="block text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 -mt-1 tracking-wider">
                Platform OS
              </span>
            </div>
          </button>

          {/* Farm selector pill */}
          <div className="hidden md:flex items-center bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-full px-3 py-1 text-xs space-x-2">
            <span className="material-symbols-outlined text-sm text-primary fill-1">location_on</span>
            <span className="font-medium truncate max-w-[160px]">{currentFarm.name}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          </div>
        </div>

        {/* Right header actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* AI Assistant Quick Pill */}
          <button
            onClick={() => setView(AppView.AI_ASSISTANT)}
            className="hidden sm:flex items-center space-x-1.5 bg-primary/10 hover:bg-primary/20 text-emerald-700 dark:text-primary border border-primary/30 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
          >
            <span className="material-symbols-outlined text-base fill-1">neurology</span>
            <span>Ask Agronomist</span>
          </button>

          {/* Notifications */}
          <button
            onClick={() => setView(AppView.NOTIFICATIONS)}
            className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 relative"
          >
            <span className="material-symbols-outlined text-xl">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-surface-dark" />
          </button>

          {/* Menu Drawer Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300"
            title="All Modules"
          >
            <span className="material-symbols-outlined text-2xl">{isMenuOpen ? 'close' : 'apps'}</span>
          </button>

          {/* Profile */}
          <button
            onClick={() => setView(AppView.PROFILE)}
            className="flex items-center space-x-2 pl-1 group"
          >
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
              alt={user?.name || 'User'}
              className="w-8 h-8 rounded-xl object-cover ring-2 ring-primary/40 group-hover:ring-primary transition-all"
            />
          </button>
        </div>
      </header>

      {/* Main Drawer Overlay for extra modules */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm flex justify-end" onClick={() => setIsMenuOpen(false)}>
          <div
            className="w-full max-w-sm bg-surface-light dark:bg-surface-dark h-full shadow-2xl p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-4 border-b border-black/10 dark:border-white/10">
              <div className="flex items-center space-x-2">
                <span className="material-symbols-outlined text-primary fill-1">hub</span>
                <h3 className="font-display font-bold text-lg">System Modules</h3>
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">
              {secondaryMenu.map((item) => (
                <button
                  key={item.view}
                  onClick={() => {
                    setView(item.view);
                    setIsMenuOpen(false);
                  }}
                  className={`p-3 rounded-2xl text-left border transition-all flex flex-col justify-between h-24 ${
                    currentView === item.view
                      ? 'bg-primary/15 border-primary text-emerald-900 dark:text-emerald-300 font-semibold'
                      : 'bg-black/5 dark:bg-white/5 border-transparent hover:border-primary/30 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl text-primary">{item.icon}</span>
                  <span className="text-xs leading-snug line-clamp-2">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 pb-24 md:pb-8 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {children}
      </main>

      {/* Bottom Floating Navigation for Mobile / Tablet */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-black/10 dark:border-white/10 pb-safe">
        <div className="flex items-center justify-around py-2 px-2">
          {navItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <button
                key={item.view}
                onClick={() => setView(item.view)}
                className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all ${
                  isActive
                    ? 'text-primary font-bold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                <div className={`relative ${isActive ? 'scale-110 transition-transform' : ''}`}>
                  <span className={`material-symbols-outlined text-2xl ${isActive ? 'fill-1' : ''}`}>
                    {item.icon}
                  </span>
                </div>
                <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
