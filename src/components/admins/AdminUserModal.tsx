import React, { useState, useEffect } from 'react';
import { X, Save, Users, Shield, Mail, Phone, Lock, Building2 } from 'lucide-react';
import { AdminUser, RoleType } from '../../types';

interface AdminUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (user: Omit<AdminUser, 'id' | 'createdAt'>, id?: string) => void;
  editingUser?: AdminUser | null;
}

export const AdminUserModal: React.FC<AdminUserModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingUser,
}) => {
  if (!isOpen) return null;

  const [username, setUsername] = useState(editingUser?.username || '');
  const [email, setEmail] = useState(editingUser?.email || '');
  const [fullName, setFullName] = useState(editingUser?.fullName || '');
  const [phone, setPhone] = useState(editingUser?.phone || '');
  const [role, setRole] = useState<RoleType>(editingUser?.role || 'GARAGE_ADMIN');
  const [status, setStatus] = useState<'ACTIVE' | 'INACTIVE' | 'SUSPENDED'>(editingUser?.status || 'ACTIVE');
  const [garageScope, setGarageScope] = useState(editingUser?.assignedGarages?.join(', ') || '*');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (editingUser) {
      setUsername(editingUser.username);
      setEmail(editingUser.email);
      setFullName(editingUser.fullName);
      setPhone(editingUser.phone);
      setRole(editingUser.role);
      setStatus(editingUser.status);
      setGarageScope(editingUser.assignedGarages?.join(', ') || '*');
      setPassword('');
    } else {
      setUsername('');
      setEmail('');
      setFullName('');
      setPhone('');
      setRole('GARAGE_ADMIN');
      setStatus('ACTIVE');
      setGarageScope('*');
      setPassword('');
    }
  }, [editingUser]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const assignedGarages = garageScope
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    onSave(
      {
        tenantId: editingUser?.tenantId || 'a0000000-0000-0000-0000-000000000001',
        username: username.trim().toLowerCase(),
        email: email.trim().toLowerCase(),
        fullName: fullName.trim(),
        phone: phone.trim(),
        role,
        status,
        assignedGarages: assignedGarages.length > 0 ? assignedGarages : ['*'],
        permissions: {},
        lastLogin: editingUser?.lastLogin,
      },
      editingUser?.id
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/60">
          <div className="flex items-center space-x-2.5">
            <Users className="w-5 h-5 text-cyan-400" />
            <h2 className="font-bold text-base text-white">
              {editingUser ? 'Modify Administrator / Staff Account' : 'Onboard New Administrator'}
            </h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-zinc-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Vikram Malhotra"
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Username *</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. vikram_admin"
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Official Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98111 22334"
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Platform RBAC Role *</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as RoleType)}
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
              >
                <option value="SUPER_ADMIN">SUPER_ADMIN — Global Super Administrator</option>
                <option value="ADMIN">ADMIN — Tenant Administrator / General Manager</option>
                <option value="GARAGE_ADMIN">GARAGE_ADMIN — Garage Owner & Admin</option>
                <option value="GARAGE_OPERATOR">GARAGE_OPERATOR — Service Advisor & Floor Tech</option>
                <option value="AUDITOR">AUDITOR — Tax Consultant & Chartered Accountant</option>
                <option value="SALES_ADMIN">SALES_ADMIN — Franchise Sales & Reseller</option>
                <option value="SUPPORT">SUPPORT — Helpdesk & Calibration Support</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Account Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
              >
                <option value="ACTIVE">ACTIVE (Authorized to Sign In)</option>
                <option value="INACTIVE">INACTIVE (Temporarily Disabled)</option>
                <option value="SUSPENDED">SUSPENDED (Security Locked)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Allowed Workshop Scopes (Garage IDs or * for all)
            </label>
            <input
              type="text"
              value={garageScope}
              onChange={(e) => setGarageScope(e.target.value)}
              placeholder="e.g. * (All workshops) or b0000000-0000-0000-0000-000000000001"
              className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 font-mono"
            />
          </div>

          {!editingUser && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Initial Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Leave blank for auto-generated temporary password"
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          )}

          {/* Buttons */}
          <div className="pt-4 border-t border-zinc-800 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 flex items-center space-x-1.5 shadow-lg shadow-cyan-500/20"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{editingUser ? 'Update Account' : 'Save & Provision'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
