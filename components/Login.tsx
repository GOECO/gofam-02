import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { authService, defaultUser } from '../services/authService';

interface LoginProps {
  onLogin: (user: User) => void;
  onNavigateToRegister: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('minh.nguyen@gofam.ai');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState<UserRole>('FARM_MANAGER');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(async () => {
      const user = await authService.login(email, role);
      setIsLoading(false);
      onLogin(user);
    }, 400);
  };

  const handleQuickDemoLogin = (selectedRole: UserRole) => {
    setRole(selectedRole);
    const user = {
      ...defaultUser,
      role: selectedRole
    };
    authService.saveSession(user);
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-[#0a120c] flex flex-col justify-center items-center p-4 sm:p-6 text-white relative">
      <div className="w-full max-w-md bg-[#121d14] border border-primary/20 rounded-3xl p-6 sm:p-8 shadow-premium relative">
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 items-center justify-center mb-4">
            <span className="material-symbols-outlined text-3xl text-primary fill-1">agriculture</span>
          </div>
          <h2 className="text-2xl font-bold font-display text-white">Welcome to GOFAM</h2>
          <p className="text-xs text-white/60 mt-1">Smart Agriculture Operating System</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-white/70 mb-1.5">User Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full bg-[#0a120c] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
            >
              <option value="FARM_MANAGER">Farm Manager (Toàn quyền quản lý)</option>
              <option value="FARMER">Farmer / Agronomist (Kỹ thuật viên)</option>
              <option value="INVESTOR">Agri Investor (Nhà đầu tư nông nghiệp)</option>
              <option value="CONSUMER">Consumer / Buyer (Người mua hàng)</option>
              <option value="ADMIN">System Administrator (Quản trị hệ thống)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-white/70 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0a120c] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-white/70 mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0a120c] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 px-4 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-sm transition-all shadow-glow flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span>
            ) : (
              <>
                <span>Sign In to Dashboard</span>
                <span className="material-symbols-outlined text-lg">login</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Access */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <p className="text-[11px] font-semibold text-white/50 uppercase tracking-wider text-center mb-3">
            Quick One-Click Demo Profiles
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => handleQuickDemoLogin('FARM_MANAGER')}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-left text-white/80 hover:text-white"
            >
              🌱 Farm Manager
            </button>
            <button
              onClick={() => handleQuickDemoLogin('INVESTOR')}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-left text-white/80 hover:text-white"
            >
              📈 Agri Investor
            </button>
            <button
              onClick={() => handleQuickDemoLogin('FARMER')}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-left text-white/80 hover:text-white"
            >
              🚜 Field Operator
            </button>
            <button
              onClick={() => handleQuickDemoLogin('ADMIN')}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-left text-white/80 hover:text-white"
            >
              ⚡ System Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
