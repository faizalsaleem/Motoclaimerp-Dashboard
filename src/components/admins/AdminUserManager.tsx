import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Users, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  KeyRound, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Building2,
  Mail,
  Phone
} from 'lucide-react';
import { AdminUser, RoleType } from '../../types';
import { AdminUserService } from '../../services/adminUserService';
import { AdminUserModal } from './AdminUserModal';

export const AdminUserManager: React.FC = () => {
  const { t } = useTranslation();

  const [users, setUsers] = useState<AdminUser[]>(() => AdminUserService.getAll());
  const [selectedRole, setSelectedRole] = useState<RoleType | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesRole = selectedRole === 'ALL' || u.role === selectedRole;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery = 
        !q ||
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.phone.includes(q);

      return matchesRole && matchesQuery;
    });
  }, [users, selectedRole, searchQuery]);

  const handleSave = (userData: Omit<AdminUser, 'id' | 'createdAt'>, id?: string) => {
    if (id) {
      AdminUserService.update(id, userData);
      showNotification('Administrator account updated successfully.');
    } else {
      AdminUserService.create(userData);
      showNotification('New administrator account onboarded and provisioned.');
    }
    setUsers(AdminUserService.getAll());
    setEditingUser(null);
  };

  const handleToggleStatus = (id: string, name: string) => {
    const nextStatus = AdminUserService.toggleStatus(id);
    setUsers(AdminUserService.getAll());
    showNotification(`Account for ${name} is now ${nextStatus}.`);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete administrator "${name}"?`)) {
      const ok = AdminUserService.delete(id);
      if (ok) {
        setUsers(AdminUserService.getAll());
        showNotification(`Administrator "${name}" removed.`);
      } else {
        alert('Super Admin root account cannot be deleted.');
      }
    }
  };

  const handleResetPassword = (username: string) => {
    showNotification(`Password reset token issued for user "${username}". Temporary access active for 24h.`);
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  const getRoleBadgeColor = (role: RoleType) => {
    switch (role) {
      case 'SUPER_ADMIN': return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
      case 'ADMIN': return 'bg-blue-500/15 text-blue-300 border-blue-500/30';
      case 'GARAGE_ADMIN': return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30';
      case 'GARAGE_OPERATOR': return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      case 'AUDITOR': return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'SALES_ADMIN': return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
      default: return 'bg-zinc-800 text-slate-300 border-zinc-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-cyan-950 border border-cyan-500 text-cyan-200 text-xs shadow-2xl flex items-center space-x-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 backdrop-blur-xl">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-cyan-400" />
            <span>{t('admins.title', 'Administrators & Staff')}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Provision, manage, and audit administrators across Super Admin, Tenant Admin, Workshop Owners, and Advisors
          </p>
        </div>

        <button
          onClick={() => {
            setEditingUser(null);
            setIsModalOpen(true);
          }}
          className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 transition shadow-lg shadow-cyan-500/20 flex items-center gap-1.5 cursor-pointer w-full sm:w-auto justify-center"
        >
          <Plus className="w-4 h-4" />
          <span>{t('admins.addNew', 'Onboard Admin')}</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('admins.searchPlaceholder', 'Search by name, email, username, or phone...')}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm bg-zinc-900/90 border border-zinc-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        <div>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value as any)}
            className="w-full px-3 py-2.5 rounded-xl text-xs sm:text-sm bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
          >
            <option value="ALL">All Roles ({users.length})</option>
            <option value="SUPER_ADMIN">Super Admins</option>
            <option value="ADMIN">Tenant Admins</option>
            <option value="GARAGE_ADMIN">Garage Admins</option>
            <option value="GARAGE_OPERATOR">Garage Operators</option>
            <option value="AUDITOR">Auditors</option>
            <option value="SALES_ADMIN">Sales Admins</option>
            <option value="SUPPORT">Support</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/70 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">User & Identity</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Assigned Garages</th>
                <th className="py-3 px-4">Account Status</th>
                <th className="py-3 px-4">Last Activity</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-medium">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    No administrator accounts match your criteria.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-zinc-800/40 transition">
                    <td className="py-3 px-4 text-white">
                      <div className="font-bold text-xs flex items-center gap-1.5">
                        <span>{u.fullName}</span>
                      </div>
                      <div className="text-[10px] text-cyan-400 font-mono mt-0.5">@{u.username}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-300">
                      <div className="flex items-center gap-1.5 text-xs">
                        <Mail className="w-3 h-3 text-slate-500" />
                        <span>{u.email}</span>
                      </div>
                      {u.phone && (
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-mono mt-0.5">
                          <Phone className="w-3 h-3 text-slate-500" />
                          <span>{u.phone}</span>
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${getRoleBadgeColor(u.role)}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-300">
                      {u.assignedGarages.includes('*') ? (
                        <span className="text-purple-400 font-bold">All Workshops (*)</span>
                      ) : (
                        <span>{u.assignedGarages.length} Workshops</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggleStatus(u.id, u.fullName)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition ${
                          u.status === 'ACTIVE'
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'bg-zinc-800 text-slate-500 border border-zinc-700'
                        }`}
                      >
                        {u.status === 'ACTIVE' ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Active</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3" />
                            <span>Inactive</span>
                          </>
                        )}
                      </button>
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-400">
                      {u.lastLogin ? new Date(u.lastLogin).toLocaleString() : 'Never'}
                    </td>
                    <td className="py-3 px-4 text-right space-x-1.5">
                      <button
                        onClick={() => handleResetPassword(u.username)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 transition"
                        title="Issue Password Reset Token"
                      >
                        <KeyRound className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          setEditingUser(u);
                          setIsModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-zinc-800 transition"
                        title="Modify Account"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      {u.role !== 'SUPER_ADMIN' && (
                        <button
                          onClick={() => handleDelete(u.id, u.fullName)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                          title="Delete User"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-zinc-800/80 bg-zinc-950/50 flex justify-between items-center text-[11px] text-slate-400">
          <span>Showing {filteredUsers.length} of {users.length} registered staff</span>
          <span>Role-Based Access Control Active</span>
        </div>
      </div>

      {/* Modal */}
      <AdminUserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editingUser={editingUser}
      />
    </div>
  );
};
