import React, { useState, useEffect } from 'react';
import { 
  X, 
  Save, 
  ShieldCheck, 
  Layers, 
  LayoutDashboard, 
  Zap, 
  CheckSquare, 
  Square,
  Lock,
  Sparkles,
  Info
} from 'lucide-react';
import { RoleDefinition } from '../../types';
import { 
  DASHBOARD_PAGES, 
  RBAC_ACTIONS, 
  DASHBOARD_WIDGETS 
} from '../../services/rbacService';

interface RoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (role: RoleDefinition) => void;
  editingRole?: RoleDefinition | null;
}

type TabType = 'profile' | 'sidebar' | 'actions' | 'widgets';

export const RoleModal: React.FC<RoleModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingRole,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [name, setName] = useState(editingRole?.name || '');
  const [code, setCode] = useState(editingRole?.code || '');
  const [description, setDescription] = useState(editingRole?.description || '');
  
  // Permissions State
  const [allAccess, setAllAccess] = useState<boolean>(Boolean(editingRole?.permissions?.all));
  const [selectedPages, setSelectedPages] = useState<string[]>(
    Array.isArray(editingRole?.permissions?.sidebar) ? editingRole!.permissions.sidebar : []
  );
  const [selectedActions, setSelectedActions] = useState<string[]>(
    Array.isArray(editingRole?.permissions?.actions) ? editingRole!.permissions.actions : []
  );
  const [selectedWidgets, setSelectedWidgets] = useState<string[]>(
    Array.isArray(editingRole?.permissions?.widgets) ? editingRole!.permissions.widgets : DASHBOARD_WIDGETS.map(w => w.key)
  );

  useEffect(() => {
    if (editingRole) {
      setName(editingRole.name);
      setCode(editingRole.code);
      setDescription(editingRole.description);
      setAllAccess(Boolean(editingRole.permissions?.all));
      setSelectedPages(Array.isArray(editingRole.permissions?.sidebar) ? editingRole.permissions.sidebar : []);
      setSelectedActions(Array.isArray(editingRole.permissions?.actions) ? editingRole.permissions.actions : []);
      setSelectedWidgets(Array.isArray(editingRole.permissions?.widgets) ? editingRole.permissions.widgets : DASHBOARD_WIDGETS.map(w => w.key));
    }
  }, [editingRole]);

  // Page selection helpers
  const togglePage = (pageKey: string) => {
    setSelectedPages(prev => 
      prev.includes(pageKey) ? prev.filter(k => k !== pageKey) : [...prev, pageKey]
    );
  };

  const selectAllPages = (select: boolean) => {
    setSelectedPages(select ? DASHBOARD_PAGES.map(p => p.key) : []);
  };

  // Action selection helpers
  const toggleAction = (actionKey: string) => {
    setSelectedActions(prev => 
      prev.includes(actionKey) ? prev.filter(k => k !== actionKey) : [...prev, actionKey]
    );
  };

  const selectAllActions = (select: boolean) => {
    setSelectedActions(select ? RBAC_ACTIONS.map(a => a.key) : []);
  };

  // Widget selection helpers
  const toggleWidget = (widgetKey: string) => {
    setSelectedWidgets(prev => 
      prev.includes(widgetKey) ? prev.filter(k => k !== widgetKey) : [...prev, widgetKey]
    );
  };

  const selectAllWidgets = (select: boolean) => {
    setSelectedWidgets(select ? DASHBOARD_WIDGETS.map(w => w.key) : []);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      code: editingRole ? editingRole.code : (code.trim().toUpperCase().startsWith('ROLE_') ? code.trim().toUpperCase() : 'ROLE_' + code.trim().toUpperCase().replace(/[^A-Z0-9_]/g, '_')),
      name: name.trim(),
      description: description.trim(),
      isSystem: editingRole ? editingRole.isSystem : false,
      userCount: editingRole?.userCount || 0,
      permissions: {
        all: allAccess,
        sidebar: allAccess ? DASHBOARD_PAGES.map(p => p.key) : selectedPages,
        actions: allAccess ? RBAC_ACTIONS.map(a => a.key) : selectedActions,
        widgets: allAccess ? DASHBOARD_WIDGETS.map(w => w.key) : selectedWidgets,
      },
    });
    onClose();
  };

  // Group actions by category
  const groupedActions = RBAC_ACTIONS.reduce((acc, a) => {
    if (!acc[a.category]) acc[a.category] = [];
    acc[a.category].push(a);
    return acc;
  }, {} as Record<string, typeof RBAC_ACTIONS>);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-4xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/70">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white">
                {editingRole ? `Edit Role: ${editingRole.name}` : 'Create Custom RBAC Role'}
              </h2>
              <p className="text-xs text-slate-400">
                VaahanTax Parity • 4-Tab Granular Permission Calibrator
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-zinc-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center border-b border-zinc-800 bg-zinc-950/40 px-6 gap-2 pt-2">
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'profile'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-500/10 rounded-t-lg'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>1. Role Profile</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('sidebar')}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'sidebar'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-500/10 rounded-t-lg'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>2. Navigation Pages ({allAccess ? 'ALL' : selectedPages.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('actions')}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'actions'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-500/10 rounded-t-lg'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>3. Action Privileges ({allAccess ? 'ALL' : selectedActions.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('widgets')}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'widgets'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-500/10 rounded-t-lg'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>4. Widgets & KPIs ({allAccess ? 'ALL' : selectedWidgets.length})</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto flex-1">
          {/* TAB 1: PROFILE */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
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
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Outline operational capabilities, garage scope, and boundary constraints for this role..."
                  className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              {/* All-Access Toggle */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-cyan-500/10 border border-amber-500/30 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span className="font-bold text-sm text-white">Full Platform Unrestricted Access (all: true)</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      SUPER ADMIN BYPASS
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    When active, this role bypasses all individual page, action, and widget permission checks (exact VaahanTax Super Admin pattern).
                  </p>
                </div>

                <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                  <input
                    type="checkbox"
                    checked={allAccess}
                    onChange={(e) => setAllAccess(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                </label>
              </div>

              {allAccess && (
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-300 flex items-center gap-2">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>Notice: Because "all: true" is selected, this role will automatically have full privileges across all navigation pages, actions, and dashboard widgets.</span>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: SIDEBAR & NAVIGATION */}
          {activeTab === 'sidebar' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Permitted Navigation Pages & Routes
                  </h3>
                  <p className="text-[11px] text-slate-400">Controls which sidebar menus and platform views are accessible</p>
                </div>
                {!allAccess && (
                  <div className="space-x-2 text-xs">
                    <button
                      type="button"
                      onClick={() => selectAllPages(true)}
                      className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-slate-300 hover:text-white text-[11px]"
                    >
                      Select All
                    </button>
                    <button
                      type="button"
                      onClick={() => selectAllPages(false)}
                      className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-slate-300 hover:text-white text-[11px]"
                    >
                      Deselect All
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {DASHBOARD_PAGES.map((page) => {
                  const isChecked = allAccess || selectedPages.includes(page.key);
                  return (
                    <label
                      key={page.key}
                      onClick={() => !allAccess && togglePage(page.key)}
                      className={`p-3 rounded-xl border text-xs flex items-start space-x-3 transition ${
                        allAccess
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-200 cursor-not-allowed'
                          : isChecked
                          ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-200 cursor-pointer'
                          : 'bg-zinc-800/40 border-zinc-800 text-slate-400 hover:bg-zinc-800 cursor-pointer'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        disabled={allAccess}
                        onChange={() => {}}
                        className="mt-0.5 rounded text-cyan-500 bg-zinc-800 border-zinc-700 pointer-events-none"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold text-xs leading-tight text-white flex items-center gap-1.5">
                          <span>{page.label}</span>
                          <span className="text-[10px] text-slate-400 font-mono">({page.category})</span>
                        </div>
                        <div className="text-[11px] text-slate-400 leading-tight mt-0.5">
                          {page.description}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: ACTIONS & PRIVILEGES */}
          {activeTab === 'actions' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Operational Actions & Mutation Capabilities
                  </h3>
                  <p className="text-[11px] text-slate-400">Fine-grained write, mutate, sanction, and deletion privileges</p>
                </div>
                {!allAccess && (
                  <div className="space-x-2 text-xs">
                    <button
                      type="button"
                      onClick={() => selectAllActions(true)}
                      className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-slate-300 hover:text-white text-[11px]"
                    >
                      Select All
                    </button>
                    <button
                      type="button"
                      onClick={() => selectAllActions(false)}
                      className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-slate-300 hover:text-white text-[11px]"
                    >
                      Deselect All
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {Object.entries(groupedActions).map(([category, actions]) => (
                  <div key={category} className="p-3.5 bg-zinc-950/40 rounded-xl border border-zinc-800/80">
                    <div className="text-xs font-bold text-white mb-2 flex items-center justify-between">
                      <span className="text-cyan-300">{category} Actions</span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {allAccess ? actions.length : actions.filter(a => selectedActions.includes(a.key)).length} / {actions.length} Enabled
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {actions.map((act) => {
                        const isChecked = allAccess || selectedActions.includes(act.key);
                        return (
                          <label
                            key={act.key}
                            onClick={() => !allAccess && toggleAction(act.key)}
                            className={`p-2.5 rounded-lg border text-xs flex items-start space-x-2.5 transition ${
                              allAccess
                                ? 'bg-amber-500/10 border-amber-500/30 text-amber-200 cursor-not-allowed'
                                : isChecked
                                ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-200 cursor-pointer'
                                : 'bg-zinc-800/40 border-zinc-800 text-slate-400 hover:bg-zinc-800 cursor-pointer'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              disabled={allAccess}
                              onChange={() => {}}
                              className="mt-0.5 rounded text-cyan-500 bg-zinc-800 border-zinc-700 pointer-events-none"
                            />
                            <div className="min-w-0">
                              <div className="font-semibold text-xs leading-tight text-white">{act.label}</div>
                              <div className="text-[10px] text-slate-500 leading-tight mt-0.5">
                                {act.description}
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
          )}

          {/* TAB 4: WIDGETS & KPIS */}
          {activeTab === 'widgets' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Dashboard Analytics & Live Telemetry Widgets
                  </h3>
                  <p className="text-[11px] text-slate-400">Specify which cards and metrics appear on this role's executive dashboard</p>
                </div>
                {!allAccess && (
                  <div className="space-x-2 text-xs">
                    <button
                      type="button"
                      onClick={() => selectAllWidgets(true)}
                      className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-slate-300 hover:text-white text-[11px]"
                    >
                      Select All
                    </button>
                    <button
                      type="button"
                      onClick={() => selectAllWidgets(false)}
                      className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-slate-300 hover:text-white text-[11px]"
                    >
                      Deselect All
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {DASHBOARD_WIDGETS.map((widget) => {
                  const isChecked = allAccess || selectedWidgets.includes(widget.key);
                  return (
                    <label
                      key={widget.key}
                      onClick={() => !allAccess && toggleWidget(widget.key)}
                      className={`p-3 rounded-xl border text-xs flex items-start space-x-3 transition ${
                        allAccess
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-200 cursor-not-allowed'
                          : isChecked
                          ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-200 cursor-pointer'
                          : 'bg-zinc-800/40 border-zinc-800 text-slate-400 hover:bg-zinc-800 cursor-pointer'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        disabled={allAccess}
                        onChange={() => {}}
                        className="mt-0.5 rounded text-cyan-500 bg-zinc-800 border-zinc-700 pointer-events-none"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold text-xs leading-tight text-white">{widget.label}</div>
                        <div className="text-[11px] text-slate-400 leading-tight mt-0.5">
                          {widget.description}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* Modal Footer */}
          <div className="pt-4 border-t border-zinc-800 flex justify-between items-center">
            <div className="text-[11px] text-slate-500">
              {allAccess ? 'Unrestricted bypass enabled' : `${selectedPages.length} pages • ${selectedActions.length} actions enabled`}
            </div>
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 flex items-center space-x-1.5 shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{editingRole ? 'Update Role' : 'Create Custom Role'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
