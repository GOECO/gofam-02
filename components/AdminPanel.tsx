import React, { useState } from 'react';
import { farmRepository } from '../repositories/farmRepository';

const AdminPanel: React.FC = () => {
  const [users] = useState(farmRepository.getAllUsers());
  const [farms] = useState(farmRepository.getAllFarms());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
          System Administration &amp; Access Control
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          RBAC user assignments, farm tenant provisioning, and cloud infrastructure telemetry
        </p>
      </div>

      <div className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">Registered Users &amp; Roles</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-black/10 dark:border-white/10 text-slate-400">
                <th className="pb-3 font-semibold">User</th>
                <th className="pb-3 font-semibold">Role</th>
                <th className="pb-3 font-semibold">Assigned Farm</th>
                <th className="pb-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/5">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-black/5 dark:hover:bg-white/5">
                  <td className="py-3 flex items-center space-x-3">
                    <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">{u.name}</span>
                      <span className="text-slate-400 text-[10px]">{u.email}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/20 text-emerald-800 dark:text-primary">
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3 text-slate-600 dark:text-slate-300">
                    {farms.find((f) => f.id === u.activeFarmId)?.name || 'All Farms'}
                  </td>
                  <td className="py-3">
                    <button className="text-primary hover:underline font-bold text-xs">Edit RBAC</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
