import React, { useState, useMemo } from 'react';
import { 
  History, 
  Search, 
  Shield, 
  Filter, 
  AlertTriangle, 
  CheckCircle2, 
  Eye, 
  Trash2, 
  Download, 
  Copy, 
  Check, 
  Clock, 
  Layers, 
  FileText,
  Calendar,
  User,
  Cpu
} from 'lucide-react';
import { AuditLog } from '../../types';

export const ACTION_COLOR_MAP: Record<string, { bg: string; text: string; border: string }> = {
  CREATE: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  ADD: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  COMPLETE: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  APPROVE: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  UPDATE: { bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/30' },
  EDIT: { bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/30' },
  MODIFY: { bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/30' },
  DELETE: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30' },
  REMOVE: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30' },
  PURGE: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30' },
  STATUS_CHANGE: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
  OVERRIDE: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
  FLUSH_REDIS: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30' },
  LOGIN: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/30' },
  AUTH: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/30' },
};

export const getActionTheme = (action: string) => {
  const upper = String(action || '').toUpperCase();
  for (const [key, theme] of Object.entries(ACTION_COLOR_MAP)) {
    if (upper.includes(key)) return theme;
  }
  return { bg: 'bg-slate-800', text: 'text-slate-300', border: 'border-slate-700' };
};

export const ENTITY_COLOR_MAP: Record<string, { bg: string; text: string }> = {
  master: { bg: 'bg-indigo-500/15', text: 'text-indigo-300' },
  role: { bg: 'bg-purple-500/15', text: 'text-purple-300' },
  operator: { bg: 'bg-amber-500/15', text: 'text-amber-300' },
  user: { bg: 'bg-teal-500/15', text: 'text-teal-300' },
  garage: { bg: 'bg-emerald-500/15', text: 'text-emerald-300' },
  invoice: { bg: 'bg-cyan-500/15', text: 'text-cyan-300' },
  claim: { bg: 'bg-blue-500/15', text: 'text-blue-300' },
  redis: { bg: 'bg-rose-500/15', text: 'text-rose-300' },
  config: { bg: 'bg-orange-500/15', text: 'text-orange-300' },
};

export const getEntityTheme = (entity: string) => {
  const lower = String(entity || '').toLowerCase();
  for (const [key, theme] of Object.entries(ENTITY_COLOR_MAP)) {
    if (lower.includes(key)) return theme;
  }
  return { bg: 'bg-slate-800', text: 'text-slate-400' };
};

const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-01',
    userName: 'Faizal Saleem',
    userEmail: 'faizal.saleem11@gmail.com',
    userRole: 'SUPER_ADMIN',
    action: 'LOGIN',
    entity: 'operator',
    entityId: 'usr-faizal-01',
    ipAddress: '45.195.129.141',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    details: {
      authMethod: 'PASSWORD_TLS',
      sessionScope: 'SUPER_ADMIN_CONSOLE',
      tenantId: 'tenant-global-01',
      status: 'SUCCESS'
    },
    createdAt: '2026-11-29T13:02:44Z',
  },
  {
    id: 'log-02',
    userName: 'Faizal Saleem',
    userEmail: 'faizal.saleem11@gmail.com',
    userRole: 'SUPER_ADMIN',
    action: 'UPDATE',
    entity: 'master',
    entityId: 'mst-part-01',
    ipAddress: '45.195.129.141',
    oldValues: { name: 'Front Bumper Cover', basePrice: 2000 },
    newValues: { name: 'Front Bumper Upper Cover', basePrice: 2150 },
    details: {
      contentType: 'PARTS',
      code: '71711M55R00',
      reason: 'Updated OEM price matrix and HSN 8708 parity'
    },
    createdAt: '2026-11-29T12:55:10Z',
  },
  {
    id: 'log-03',
    userName: 'Faizal Saleem',
    userEmail: 'faizal.saleem11@gmail.com',
    userRole: 'SUPER_ADMIN',
    action: 'STATUS_CHANGE',
    entity: 'role',
    entityId: 'GARAGE_OPERATOR',
    ipAddress: '45.195.129.141',
    details: {
      modifiedRole: 'GARAGE_OPERATOR',
      permissionDiff: { 'invoices.delete': false },
      reason: 'Restricted direct bill deletion for operator tier'
    },
    createdAt: '2026-11-29T12:45:00Z',
  },
  {
    id: 'log-04',
    userName: 'Faizal Saleem',
    userEmail: 'faizal.saleem11@gmail.com',
    userRole: 'SUPER_ADMIN',
    action: 'CREATE',
    entity: 'operator',
    entityId: 'usr-op-02',
    ipAddress: '76.13.17.212',
    details: {
      createdUser: 'vikram_brotech',
      email: 'vikram@brotech.co.in',
      assignedGarage: 'gar-01-brotech',
      assignedRole: 'WORKSHOP_ADMIN'
    },
    createdAt: '2026-11-29T12:30:20Z',
  },
  {
    id: 'log-05',
    userName: 'Faizal Saleem',
    userEmail: 'faizal.saleem11@gmail.com',
    userRole: 'SUPER_ADMIN',
    action: 'FLUSH_REDIS',
    entity: 'redis',
    entityId: 'master:content:PARTS:*',
    ipAddress: '45.195.129.141',
    details: {
      evictedPrefix: 'master:content:PARTS:*',
      keysPurged: 3,
      reason: 'Live master catalog re-indexing'
    },
    createdAt: '2026-11-29T12:05:15Z',
  },
  {
    id: 'log-06',
    userName: 'Vikram Malhotra',
    userEmail: 'vikram@brotech.co.in',
    userRole: 'WORKSHOP_ADMIN',
    action: 'CREATE',
    entity: 'invoice',
    entityId: 'GBS/26-27/0042',
    ipAddress: '103.24.88.12',
    details: {
      invoiceNumber: 'GBS/26-27/0042',
      customerName: 'Rahul Sharma',
      regNo: 'DL01AB4321',
      grossTotal: 25488,
      isInsuranceClaim: true,
      insurer: 'ICICI Lombard'
    },
    createdAt: '2026-11-29T11:42:00Z',
  },
];

export const AuditLogsView: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [search, setSearch] = useState('');
  const [entityFilter, setEntityFilter] = useState('ALL');
  const [actionFilter, setActionFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState('ALL');

  // Modals
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isPurgeModalOpen, setIsPurgeModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const filteredLogs = useMemo(() => {
    return logs.filter(l => {
      const q = search.toLowerCase();
      const matchSearch = 
        !q ||
        l.action.toLowerCase().includes(q) ||
        (l.userName || '').toLowerCase().includes(q) ||
        (l.userEmail || '').toLowerCase().includes(q) ||
        l.entity.toLowerCase().includes(q) ||
        (l.entityId || '').toLowerCase().includes(q) ||
        (l.ipAddress || '').includes(q);

      const matchEntity = entityFilter === 'ALL' || l.entity.toLowerCase() === entityFilter.toLowerCase();
      const matchAction = actionFilter === 'ALL' || l.action.toUpperCase().includes(actionFilter.toUpperCase());
      
      return matchSearch && matchEntity && matchAction;
    });
  }, [logs, search, entityFilter, actionFilter, dateFilter]);

  const handleCopyJson = (obj: any) => {
    navigator.clipboard.writeText(JSON.stringify(obj, null, 2));
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 1500);
  };

  const handlePurgeLogs = () => {
    setLogs(prev => prev.slice(0, 3));
    setIsPurgeModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20 font-black">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <span>Security & Audit Trails (Audit Logs)</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                IMMUTABLE ENGINE
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 font-mono">
              Captures all mutations across Masters, RBAC, Operators, Workshops, Invoices, and Redis
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsPurgeModalOpen(true)}
            className="px-3.5 py-2 rounded-xl text-xs font-bold border border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Purge Old Logs ({'>'}15 days)</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          {/* Search Input */}
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by operator, email, action, entity, IP or entity ID..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition"
            />
          </div>

          {/* Entity Filter */}
          <div>
            <select
              value={entityFilter}
              onChange={e => setEntityFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 transition"
            >
              <option value="ALL">All Entities</option>
              <option value="master">Masters</option>
              <option value="role">RBAC Roles</option>
              <option value="operator">Operators & Staff</option>
              <option value="garage">Workshops</option>
              <option value="invoice">Invoices</option>
              <option value="redis">Redis Operations</option>
            </select>
          </div>

          {/* Action Filter */}
          <div>
            <select
              value={actionFilter}
              onChange={e => setActionFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 transition"
            >
              <option value="ALL">All Actions</option>
              <option value="CREATE">CREATE / ADD</option>
              <option value="UPDATE">UPDATE / EDIT</option>
              <option value="DELETE">DELETE / PURGE</option>
              <option value="STATUS_CHANGE">STATUS_CHANGE</option>
              <option value="FLUSH_REDIS">FLUSH_REDIS</option>
              <option value="LOGIN">LOGIN / AUTH</option>
            </select>
          </div>
        </div>
      </div>

      {/* Audit Logs Table Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/70 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Operator / Actor</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Entity</th>
                <th className="py-3 px-4">Entity ID</th>
                <th className="py-3 px-4">IP Address</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    No audit records match your search or filter parameters.
                  </td>
                </tr>
              ) : (
                filteredLogs.map(log => {
                  const actionTheme = getActionTheme(log.action);
                  const entityTheme = getEntityTheme(log.entity);

                  return (
                    <tr key={log.id} className="hover:bg-slate-800/40 transition">
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-400">
                        {log.createdAt ? new Date(log.createdAt).toLocaleString('en-IN') : '—'}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-white text-xs">{log.userName || 'System'}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{log.userEmail}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${actionTheme.bg} ${actionTheme.text} ${actionTheme.border}`}>
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${entityTheme.bg} ${entityTheme.text}`}>
                          {log.entity}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-cyan-300">
                        {log.entityId || '—'}
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-400 text-[11px]">
                        {log.ipAddress || '—'}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => {
                            setSelectedLog(log);
                            setIsDetailModalOpen(true);
                            setIsCopied(false);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 hover:text-cyan-300 text-xs font-bold transition flex items-center space-x-1 ml-auto cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Inspect</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/50 flex justify-between items-center text-[11px] text-slate-400">
          <span>Showing {filteredLogs.length} of {logs.length} audit entries</span>
          <span>VaahanTax-Grade Audit Log Engine</span>
        </div>
      </div>

      {/* Inspect Log Details Modal */}
      {isDetailModalOpen && selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl shadow-2xl text-slate-100 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/60">
              <div className="flex items-center space-x-2.5">
                <FileText className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="font-bold text-sm">Audit Log Event Inspection</h3>
                  <p className="text-[10px] text-slate-400 font-mono">
                    ID: {selectedLog.id} • {selectedLog.createdAt}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4 text-xs">
              {/* Event Metadata Cards */}
              <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500">Operator</span>
                  <p className="font-bold text-white">{selectedLog.userName} ({selectedLog.userRole})</p>
                  <p className="font-mono text-slate-400 text-[10px]">{selectedLog.userEmail}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500">IP & Origin</span>
                  <p className="font-mono font-bold text-cyan-300">{selectedLog.ipAddress}</p>
                  <p className="text-[10px] text-slate-400 truncate max-w-xs">{selectedLog.userAgent || 'API Client'}</p>
                </div>
              </div>

              {/* Event Details JSON */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                    Payload & Mutation Details:
                  </span>
                  <button
                    onClick={() => handleCopyJson(selectedLog.details || selectedLog)}
                    className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 text-[10px] font-bold flex items-center space-x-1"
                  >
                    {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{isCopied ? 'Copied!' : 'Copy JSON'}</span>
                  </button>
                </div>
                <pre className="bg-slate-950 border border-slate-800 p-4 rounded-xl font-mono text-xs overflow-x-auto max-h-72 text-cyan-300">
                  {JSON.stringify(selectedLog.details || { oldValues: selectedLog.oldValues, newValues: selectedLog.newValues }, null, 2)}
                </pre>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/40 flex justify-end">
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Purge Modal */}
      {isPurgeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl text-slate-100 space-y-4">
            <div className="flex items-center space-x-3 text-rose-400">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="font-bold text-base">Purge Historical Logs</h3>
            </div>
            <p className="text-xs text-slate-300">
              Are you sure you want to delete audit log entries older than 15 days? Recent security and mutation history will be safely preserved.
            </p>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setIsPurgeModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handlePurgeLogs}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
              >
                Confirm Purge
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
