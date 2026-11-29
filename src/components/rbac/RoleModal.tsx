import React, { useState } from 'react';
import { X, Save, ShieldCheck, CheckSquare, Square } from 'lucide-react';
import { RoleDefinition } from '../../types';
import { PLATFORM_PERMISSIONS } from '../../services/rbacService';

interface RoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (role: RoleDefinition) => void;
  editingRole?: RoleDefinition | null;
}

export const RoleModal: React.FC<RoleModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingRole,
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState(editingRole?.name || '');
  const [code, setCode] = useState(editingRole?.code || '');
  const [description, setDescription] = useState(editingRole?.description || '');
  const [permissions, setPermissions] = useState<Record<string, boolean>>(
    editingRole?.permissions || {}
  );

  const togglePermission = (permCode: string) => {
    setPermissions(prev => ({
      ...prev,
      [permCode]: !prev[permCode],
    }));
  };

  const handleSelectAll = (select: boolean) => {
    const updated: Record<string, boolean> = {};
    PLATFORM_PERMISSIONS.forEach(p => {
      updated[p.code] = select;
    });
    setPermissions(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      code: editingRole ? editingRole.code : 'ROLE_' + code.trim().toUpperCase().replace(/[^A-Z0-9_]/g, '_'),
      name: name.trim(),
      description: description.trim(),
      isSystem: editingRole ? editingRole.isSystem : false,
      userCount: editingRole?.userCount || 0,
      permissions,
    });
    onClose();
  };

  // Group permissions by module
  const groupedPermissions = PLATFORM_PERMISSIONS.reduce((acc, p) => {
    if (!acc[p.module]) acc[p.module] = [];
    acc[p.module].push(p);
    return acc;
  }, {} as Record<string, typeof PLATFORM_PERMISSIONS>);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-3xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/60">
          <div className="flex items-center space-x-2.5">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <h2 className="font-bold text-base text-white">
              {editingRole ? `Modify Role: ${editingRole.name}` : 'Create Custom RBAC Role'}
            </h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-zinc-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Role Title *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Regional Claims Surveyor"
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Role Code (Uppercase Identifier) *</label>
              <input
                type="text"
                required
                disabled={!!editingRole}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. REGIONAL_SURVEYOR"
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 font-mono disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Role Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Outline operational capabilities and boundary constraints for this role..."
              className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          {/* Permission Matrix Controls */}
          <div className="pt-2">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Capability & Privilege Matrix
              </h3>
              <div className="space-x-2 text-xs">
                <button
                  type="button"
                  onClick={() => handleSelectAll(true)}
                  className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-slate-300 hover:text-white text-[11px]"
                >
                  Select All
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectAll(false)}
                  className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-slate-300 hover:text-white text-[11px]"
                >
                  Deselect All
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {Object.entries(groupedPermissions).map(([moduleName, perms]) => (
                <div key={moduleName} className="p-3.5 bg-zinc-950/40 rounded-xl border border-zinc-800/80">
                  <div className="text-xs font-bold text-white mb-2 flex items-center justify-between">
                    <span>{moduleName} Module</span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {perms.filter(p => !!permissions[p.code]).length} / {perms.length} Granted
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {perms.map((p) => {
                      const isGranted = !!permissions[p.code];
                      return (
                        <label
                          key={p.code}
                          onClick={() => togglePermission(p.code)}
                          className={`p-2 rounded-lg border text-xs flex items-start space-x-2 cursor-pointer transition ${
                            isGranted
                              ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-200'
                              : 'bg-zinc-800/40 border-zinc-800 text-slate-400 hover:bg-zinc-800'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isGranted}
                            onChange={() => {}}
                            className="mt-0.5 rounded text-cyan-500 bg-zinc-800 border-zinc-700 pointer-events-none"
                          />
                          <div className="min-w-0">
                            <div className="font-semibold text-xs leading-tight">{p.name}</div>
                            <div className="text-[10px] text-slate-500 leading-tight mt-0.5 truncate">
                              {p.description}
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Footer */}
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
              <span>{editingRole ? 'Update Role' : 'Create Custom Role'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
