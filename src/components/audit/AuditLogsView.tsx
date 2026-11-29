import React, { useState } from 'react';
import { History, Search, Shield, Filter, AlertTriangle, CheckCircle2, UserCheck, KeyRound } from 'lucide-react';

interface AuditLogEntry {
  id: string;
  action: string;
  category: 'AUTH' | 'MASTER' | 'RBAC' | 'INVOICE' | 'SECURITY';
  actor: string;
  ipAddress: string;
  details: string;
  timestamp: string;
  status: 'SUCCESS' | 'WARNING' | 'FAILED';
}

const INITIAL_LOGS: AuditLogEntry[] = [
  {
    id: 'log-01',
    action: 'SUPER_ADMIN_LOGIN',
    category: 'AUTH',
    actor: 'admin (Faizal Saleem)',
    ipAddress: '45.195.129.141',
    details: 'Successful Super Admin sign-in to cloud control center via TLS session',
    timestamp: '2026-11-29T13:02:44Z',
    status: 'SUCCESS',
  },
  {
    id: 'log-02',
    action: 'MASTER_RECORD_UPSERT',
    category: 'MASTER',
    actor: 'admin (Faizal Saleem)',
    ipAddress: '45.195.129.141',
    details: 'Polymorphic master updated: PARTS (71711M55R00 - Front Bumper)',
    timestamp: '2026-11-29T12:55:10Z',
    status: 'SUCCESS',
  },
  {
    id: 'log-03',
    action: 'ROLE_PERMISSION_CALIBRATION',
    category: 'RBAC',
    actor: 'admin (Faizal Saleem)',
    ipAddress: '45.195.129.141',
    details: 'Modified GARAGE_OPERATOR capability matrix: Restricted invoice deletion',
    timestamp: '2026-11-29T12:45:00Z',
    status: 'SUCCESS',
  },
  {
    id: 'log-04',
    action: 'GARAGE_ADMIN_ONBOARDED',
    category: 'AUTH',
    actor: 'admin (Faizal Saleem)',
    ipAddress: '76.13.17.212',
    details: 'Provisioned Vikram Malhotra (@vikram_brotech) with GARAGE_ADMIN role',
    timestamp: '2026-11-29T12:30:20Z',
    status: 'SUCCESS',
  },
  {
    id: 'log-05',
    action: 'INVALID_AUTH_ATTEMPT',
    category: 'SECURITY',
    actor: 'unknown_client',
    ipAddress: '185.220.101.5',
    details: 'Failed password attempt for operator account — blocked by rate limiter',
    timestamp: '2026-11-29T11:14:02Z',
    status: 'WARNING',
  },
];

export const AuditLogsView: React.FC = () => {
  const [logs] = useState<AuditLogEntry[]>(INITIAL_LOGS);
  const [search, setSearch] = useState('');

  const filteredLogs = logs.filter(l =>
    !search ||
    l.action.toLowerCase().includes(search.toLowerCase()) ||
    l.actor.toLowerCase().includes(search.toLowerCase()) ||
    l.details.toLowerCase().includes(search.toLowerCase()) ||
    l.ipAddress.includes(search)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 backdrop-blur-xl">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <History className="w-6 h-6 text-cyan-400" />
            <span>Security & Audit Trails</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Immutable system event logs, authentication telemetry, master updates, and permission calibrations
          </p>
        </div>

        <div className="text-xs font-mono px-3 py-1.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 font-bold">
          Immutable Audit Engine Active
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Filter audit logs by event, actor, details, or IP address..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm bg-zinc-900/90 border border-zinc-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>

      {/* Table */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/70 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Event Type</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Actor</th>
                <th className="py-3 px-4">IP Address</th>
                <th className="py-3 px-4">Details</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-medium">
              {filteredLogs.map(l => (
                <tr key={l.id} className="hover:bg-zinc-800/40 transition">
                  <td className="py-3 px-4 font-mono text-[11px] text-slate-400">
                    {new Date(l.timestamp).toLocaleString()}
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-white text-xs">
                    {l.action}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-zinc-800 text-slate-300 border border-zinc-700">
                      {l.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-cyan-400 font-semibold">
                    {l.actor}
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-400">
                    {l.ipAddress}
                  </td>
                  <td className="py-3 px-4 text-slate-300 max-w-md">
                    {l.details}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      l.status === 'SUCCESS'
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        : l.status === 'WARNING'
                        ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                        : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                    }`}>
                      {l.status}
                    </span>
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
