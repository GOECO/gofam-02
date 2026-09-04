import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { authService } from '../services/authService';

interface ProfileProps {
  user: User;
  onUpdate: (user: User) => void;
  onBack: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdate, onBack }) => {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone || '+84 912 345 678');
  const [role, setRole] = useState<UserRole>(user.role);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...user,
      name,
      phone,
      role
    };
    onUpdate(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    authService.logout();
    window.location.reload();
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            User Profile &amp; Identity
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            RBAC Access Controls &amp; Farm Operator Credentials
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-5">
        <div className="flex items-center space-x-4">
          <img
            src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
            alt={user.name}
            className="w-20 h-20 rounded-2xl object-cover ring-2 ring-primary/40 shadow-glow"
          />
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{user.name}</h3>
            <span className="text-xs text-slate-500 block">{user.email}</span>
            <span className="inline-block mt-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-primary/20 text-emerald-800 dark:text-primary uppercase">
              {user.role}
            </span>
          </div>
        </div>

        {saved && (
          <div className="p-3 bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs font-bold flex items-center space-x-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            <span>Profile successfully updated!</span>
          </div>
        )}

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:border-primary focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Phone Number
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Assigned Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:border-primary focus:outline-none"
            >
              <option value="FARM_MANAGER">Farm Manager</option>
              <option value="FARMER">Farmer / Field Agronomist</option>
              <option value="INVESTOR">Agri Investor</option>
              <option value="CONSUMER">Direct Consumer</option>
              <option value="ADMIN">System Administrator</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-black/5 dark:border-white/10">
          <button
            type="button"
            onClick={handleLogout}
            className="text-xs font-bold text-red-500 hover:underline flex items-center space-x-1"
          >
            <span className="material-symbols-outlined text-base">logout</span>
            <span>Sign Out</span>
          </button>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
