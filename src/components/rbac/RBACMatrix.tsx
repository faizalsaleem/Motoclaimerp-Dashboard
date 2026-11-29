import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  ShieldCheck, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  Minus, 
  Lock, 
  Layers,
  HelpCircle,
  FileCheck
} from 'lucide-react';
import { RoleDefinition } from '../../types';
import { PLATFORM_PERMISSIONS, RBACService } from '../../services/rbacService';
import { RoleModal } from './RoleModal';

export const RBACMatrix: React.FC = () => {
  const { t } = useTranslation();

  const [roles, setRoles] = useState<RoleDefinition[]>(() => RBACService.getRoles());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<RoleDefinition | null>(null);

  const handleSaveRole = (roleData: RoleDefinition) => {
    if (editingRole) {
      RBACService.updateRole(editingRole.code, roleData);
    } else {
      RBACService.createRole(roleData);
    }
    setRoles(RBACService.getRoles());
    setEditingRole(null);
  };

  const handleDeleteRole = (code: string, name: string) => {
    if (confirm(`Are you sure you want to delete role "${name}"?`)) {
      const ok = RBACService.deleteRole(code);
      if (ok) {
        setRoles(RBACService.getRoles());
      } else {
        alert('System preset roles cannot be deleted.');
      }
    }
  };

  // Group permissions by module
  const groupedPermissions = PLATFORM_PERMISSIONS.reduce((acc, p) => {
    if (!acc[p.module]) acc[p.module] = [];
    acc[p.module].push(p);
    return acc;
  }, {} as Record<string, typeof PLATFORM_PERMISSIONS>);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 backdrop-blur-xl">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-cyan-400" />
            <span>{t('rbac.title', 'RBAC & Permission Matrix')}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Enterprise Role-Based Access Control: calibrate capabilities, audit boundaries, and define custom role tiers
          </p>
        </div>

        <button
          onClick={() => {
            setEditingRole(null);
            setIsModalOpen(true);
          }}
          className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 transition shadow-lg shadow-cyan-500/20 flex items-center gap-1.5 cursor-pointer w-full sm:w-auto justify-center"
        >
          <Plus className="w-4 h-4" />
          <span>{t('rbac.createRole', 'Create Custom Role')}</span>
        </button>
      </div>

      {/* Role Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {roles.map((r) => {
          const grantedCount = Object.values(r.permissions).filter(Boolean).length;

          return (
            <div 
              key={r.code}
              className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex flex-col justify-between hover:border-zinc-700 transition shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 uppercase">
                    {r.code}
                  </span>
                  {r.isSystem ? (
                    <span className="text-[10px] text-slate-500 flex items-center gap-1 font-semibold">
                      <Lock className="w-3 h-3 text-slate-500" />
                      <span>System</span>
                    </span>
                  ) : (
                    <span className="text-[10px] text-amber-400 font-bold">Custom</span>
                  )}
                </div>

                <h3 className="font-bold text-sm text-white mt-2.5">{r.name}</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">
                  {r.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-xs text-slate-300 font-semibold">
                  <strong className="text-cyan-400">{grantedCount}</strong> / {PLATFORM_PERMISSIONS.length} Privileges
                </span>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => {
                      setEditingRole(r);
                      setIsModalOpen(true);
                    }}
                    className="p-1 rounded text-slate-400 hover:text-white hover:bg-zinc-800 transition"
                    title="Calibrate Role Permissions"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  {!r.isSystem && (
                    <button
                      onClick={() => handleDeleteRole(r.code, r.name)}
                      className="p-1 rounded text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                      title="Delete Custom Role"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Privilege Matrix Grid View */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-zinc-800 bg-zinc-950/70 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-cyan-400" />
              <span>Full Cross-Role Privilege Matrix</span>
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Authoritative mapping of platform capabilities across active roles
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/90 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4 min-w-[240px]">Platform Capability</th>
                {roles.map((r) => (
                  <th key={r.code} className="py-3 px-3 text-center min-w-[100px]">
                    <div className="font-bold text-slate-300 truncate">{r.name}</div>
                    <div className="text-[9px] text-cyan-400 font-mono font-normal truncate mt-0.5">
                      {r.code}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-medium">
              {Object.entries(groupedPermissions).map(([moduleName, perms]) => (
                <React.Fragment key={moduleName}>
                  <tr className="bg-zinc-950/50">
                    <td colSpan={roles.length + 1} className="py-2 px-4 font-bold text-cyan-400 uppercase tracking-widest text-[10px]">
                      {moduleName} Module
                    </td>
                  </tr>
                  {perms.map((p) => (
                    <tr key={p.code} className="hover:bg-zinc-800/30 transition">
                      <td className="py-2.5 px-4 text-white">
                        <div className="font-semibold text-xs leading-tight">{p.name}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{p.code}</div>
                      </td>
                      {roles.map((r) => {
                        const isGranted = r.code === 'SUPER_ADMIN' || !!r.permissions[p.code];
                        return (
                          <td key={r.code} className="py-2.5 px-3 text-center">
                            {isGranted ? (
                              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                <Check className="w-3 h-3" />
                              </span>
                            ) : (
                              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-zinc-800 text-slate-600">
                                <Minus className="w-3 h-3" />
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Modal */}
      <RoleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveRole}
        editingRole={editingRole}
      />
    </div>
  );
};
