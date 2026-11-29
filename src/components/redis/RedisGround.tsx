import React, { useState, useEffect, useMemo } from 'react';
import { 
  Database, 
  RefreshCw, 
  Search, 
  Trash2, 
  Eye, 
  Copy, 
  Check, 
  AlertTriangle, 
  Clock, 
  Cpu, 
  Server, 
  Zap,
  Filter,
  Layers,
  Activity,
  FileCode,
  ShieldAlert
} from 'lucide-react';
import { RedisKeyInfo, RedisStats } from '../../types';

const INITIAL_REDIS_STATS: RedisStats = {
  version: '7.2.4 (Upstash TLS)',
  usedMemoryHuman: '1.48 MB',
  connectedClients: 4,
  totalKeys: 18,
  uptimeDays: 99.98,
  hitRate: 96.4,
};

const INITIAL_REDIS_KEYS: (RedisKeyInfo & { value: any })[] = [
  {
    name: 'master:content:PARTS:en',
    prefix: 'master:',
    type: 'string',
    ttl: 86400,
    size: 24576,
    value: {
      cachedAt: '2026-11-29T14:00:00Z',
      contentType: 'PARTS',
      count: 7,
      sampleItems: [
        { code: '71711M55R00', name: 'Front Bumper Upper Cover', rate: 2150 },
        { code: '35120M55R00', name: 'Headlamp Assembly RH', rate: 3850 },
      ]
    }
  },
  {
    name: 'master:content:MAKES:en',
    prefix: 'master:',
    type: 'string',
    ttl: 86400,
    size: 4096,
    value: {
      cachedAt: '2026-11-29T14:00:00Z',
      contentType: 'MAKES',
      makes: ['MARUTI_SUZUKI', 'HYUNDAI', 'TATA', 'MAHINDRA', 'HONDA', 'TOYOTA']
    }
  },
  {
    name: 'master:content:INSURERS:en',
    prefix: 'master:',
    type: 'string',
    ttl: 86400,
    size: 8192,
    value: {
      cachedAt: '2026-11-29T14:00:00Z',
      insurersCount: 12,
      deskAvailable: true
    }
  },
  {
    name: 'master:roles:cache',
    prefix: 'master:',
    type: 'hash',
    ttl: -1,
    size: 6144,
    value: {
      super_admin: '{"all": true}',
      garage_admin: '{"sidebar": ["dashboard", "invoices", "jobcards"], "actions": ["create_invoice"]}',
      claims_specialist: '{"actions": ["estimate_approve"]}'
    }
  },
  {
    name: 'session:admin:usr-faizal-01',
    prefix: 'session:',
    type: 'hash',
    ttl: 28800,
    size: 1536,
    value: {
      userId: 'usr-faizal-01',
      email: 'faizal.saleem11@gmail.com',
      role: 'SUPER_ADMIN',
      ip: '45.195.129.141',
      loginTime: '2026-11-29T13:02:44Z',
      activeTenant: 'tenant-global-01'
    }
  },
  {
    name: 'session:garage:brotech-op-02',
    prefix: 'session:',
    type: 'hash',
    ttl: 14400,
    size: 1280,
    value: {
      userId: 'usr-op-02',
      username: 'vikram_brotech',
      garageId: 'gar-01-brotech',
      role: 'GARAGE_ADMIN',
      loginTime: '2026-11-29T12:30:00Z'
    }
  },
  {
    name: 'notice:global',
    prefix: 'notice:',
    type: 'string',
    ttl: -1,
    size: 512,
    value: {
      title: 'Scheduled GSTN Portal Maintenance Notice',
      message: 'GSTN Portal returns filing window will be temporarily under maintenance on Sunday 02:00 AM to 04:00 AM.',
      level: 'warning',
      isActive: true,
      targetAudience: 'ALL'
    }
  },
  {
    name: 'stats:counters:daily_invoices',
    prefix: 'stats:',
    type: 'string',
    ttl: 86400,
    size: 128,
    value: 48
  },
  {
    name: 'stats:counters:total_turnover_inr',
    prefix: 'stats:',
    type: 'string',
    ttl: -1,
    size: 256,
    value: 4125890.50
  },
  {
    name: 'stats:garages:active_nodes',
    prefix: 'stats:',
    type: 'set',
    ttl: 3600,
    size: 1024,
    value: ['gar-01-brotech', 'gar-02-apex', 'gar-03-classic', 'gar-04-sharma', 'gar-05-autocraft']
  },
  {
    name: 'logs:recent_timeline',
    prefix: 'logs:',
    type: 'zset',
    ttl: 604800,
    size: 16384,
    value: [
      { score: 1732885364, member: 'log-01:SUPER_ADMIN_LOGIN' },
      { score: 1732884910, member: 'log-02:MASTER_RECORD_UPSERT' },
      { score: 1732884300, member: 'log-03:ROLE_PERMISSION_CALIBRATION' },
    ]
  },
  {
    name: 'app_config:motoclaimerp:version',
    prefix: 'other:',
    type: 'string',
    ttl: -1,
    size: 64,
    value: '2.0.0-PROD'
  }
];

export const RedisGround: React.FC = () => {
  const [stats, setStats] = useState<RedisStats>(INITIAL_REDIS_STATS);
  const [keysList, setKeysList] = useState(INITIAL_REDIS_KEYS);
  const [selectedPrefix, setSelectedPrefix] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Inspector Modal
  const [viewKey, setViewKey] = useState<any | null>(null);
  const [beautify, setBeautify] = useState(true);
  const [isCopied, setIsCopied] = useState(false);

  // Delete Confirm Modal
  const [deleteModalKey, setDeleteModalKey] = useState<string | null>(null);
  const [isFlushPrefixModal, setIsFlushPrefixModal] = useState<string | null>(null);

  const prefixes = [
    { label: 'All Keys', value: 'ALL' },
    { label: 'master:* (Catalogs)', value: 'master:' },
    { label: 'session:* (Auth)', value: 'session:' },
    { label: 'notice:* (Broadcasts)', value: 'notice:' },
    { label: 'stats:* (Metrics)', value: 'stats:' },
    { label: 'logs:* (Queues)', value: 'logs:' },
    { label: 'other:*', value: 'other:' },
  ];

  const filteredKeys = useMemo(() => {
    return keysList.filter(k => {
      const matchPrefix = selectedPrefix === 'ALL' || k.prefix === selectedPrefix;
      const matchSearch = !search || k.name.toLowerCase().includes(search.toLowerCase());
      return matchPrefix && matchSearch;
    });
  }, [keysList, selectedPrefix, search]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  const handleDeleteKey = (keyName: string) => {
    setKeysList(prev => prev.filter(k => k.name !== keyName));
    setDeleteModalKey(null);
  };

  const handleFlushPrefix = (prefix: string) => {
    setKeysList(prev => prev.filter(k => k.prefix !== prefix));
    setIsFlushPrefixModal(null);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 1500);
  };

  const formatTTL = (ttl: number) => {
    if (ttl === -1) return 'No Expiry (Persistent)';
    if (ttl < 60) return `${ttl}s`;
    if (ttl < 3600) return `${Math.floor(ttl / 60)}m ${ttl % 60}s`;
    return `${Math.floor(ttl / 3600)}h ${Math.floor((ttl % 3600) / 60)}m`;
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-gradient-to-tr from-rose-500 to-red-600 text-white shadow-lg shadow-rose-500/20 font-black">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <span>Redis Ground & Memory Caching</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                TLS CONNECTED
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 font-mono">
              Upstash Serverless Redis Cluster • perfect-flamingo-209036.upstash.io:6379
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleRefresh}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 transition flex items-center gap-1.5 cursor-pointer ${
              isRefreshing ? 'animate-spin' : ''
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Refresh Stats</span>
          </button>
        </div>
      </div>

      {/* Redis Live Telemetry KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/90 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase font-bold tracking-wider">
            <span>Used Memory</span>
            <Cpu className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-2xl font-black font-mono text-rose-400 mt-1">{stats.usedMemoryHuman}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">High Performance In-Memory</p>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/90 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase font-bold tracking-wider">
            <span>Connected Clients</span>
            <Server className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl font-black font-mono text-cyan-400 mt-1">{stats.connectedClients}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Active TLS Connections</p>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/90 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase font-bold tracking-wider">
            <span>Total Keys Cached</span>
            <Database className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-black font-mono text-amber-400 mt-1">{keysList.length}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Across 6 Namespaces</p>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/90 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase font-bold tracking-wider">
            <span>Cache Hit Rate</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black font-mono text-emerald-400 mt-1">{stats.hitRate}%</p>
          <p className="text-[10px] text-emerald-500 mt-0.5">Optimal Cache Efficiency</p>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/90 shadow-sm col-span-2 md:col-span-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase font-bold tracking-wider">
            <span>Cluster Uptime</span>
            <Clock className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-black font-mono text-purple-400 mt-1">{stats.uptimeDays}%</p>
          <p className="text-[10px] text-slate-500 mt-0.5">High Availability SLA</p>
        </div>
      </div>

      {/* Namespace Filter Pills & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {prefixes.map((p) => {
            const isSelected = selectedPrefix === p.value;
            const count = p.value === 'ALL' ? keysList.length : keysList.filter(k => k.prefix === p.value).length;

            return (
              <button
                key={p.value}
                onClick={() => setSelectedPrefix(p.value)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-2 border cursor-pointer ${
                  isSelected
                    ? 'bg-rose-500/15 border-rose-500 text-rose-300 ring-1 ring-rose-500'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span>{p.label}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  isSelected ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {selectedPrefix !== 'ALL' && (
          <button
            onClick={() => setIsFlushPrefixModal(selectedPrefix)}
            className="px-3 py-1.5 rounded-xl text-xs font-bold border border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Flush Prefix ({selectedPrefix}*)</span>
          </button>
        )}
      </div>

      {/* Search Input Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Redis keys by name or namespace pattern (e.g. master:*, session:*, stats:*)..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500 transition"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3.5 top-3 text-xs text-slate-400 hover:text-white"
          >
            Clear
          </button>
        )}
      </div>

      {/* Redis Keys Table Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/70 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Key Name</th>
                <th className="py-3 px-4">Namespace</th>
                <th className="py-3 px-4">Data Type</th>
                <th className="py-3 px-4">TTL (Time to Live)</th>
                <th className="py-3 px-4 text-right">Size</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium font-mono">
              {filteredKeys.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500 font-sans">
                    No Redis keys found matching this namespace or filter.
                  </td>
                </tr>
              ) : (
                filteredKeys.map((k) => (
                  <tr key={k.name} className="hover:bg-slate-800/40 transition">
                    <td className="py-3 px-4 font-bold text-rose-300">
                      {k.name}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        {k.prefix}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 uppercase">
                        {k.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-300 font-sans">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        k.ttl === -1 ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' : 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20'
                      }`}>
                        {formatTTL(k.ttl)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-slate-400">
                      {k.size ? `${(k.size / 1024).toFixed(1)} KB` : '—'}
                    </td>
                    <td className="py-3 px-4 text-right space-x-1.5 font-sans">
                      <button
                        onClick={() => {
                          setViewKey(k);
                          setIsCopied(false);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-800 transition"
                        title="Inspect Key Value"
                      >
                        <Eye className="w-3.5 h-3.5 inline mr-1" />
                        <span className="text-[11px] font-semibold">Inspect</span>
                      </button>
                      <button
                        onClick={() => setDeleteModalKey(k.name)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                        title="Delete Key"
                      >
                        <Trash2 className="w-3.5 h-3.5 inline" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/50 flex justify-between items-center text-[11px] text-slate-400">
          <span>Showing {filteredKeys.length} of {keysList.length} active Redis keys</span>
          <span>Redis Ground Engine v2.0</span>
        </div>
      </div>

      {/* Inspect Key Value Modal */}
      {viewKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl shadow-2xl text-slate-100 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/60">
              <div className="flex items-center space-x-2.5">
                <FileCode className="w-5 h-5 text-rose-400" />
                <div>
                  <h3 className="font-bold text-sm font-mono text-rose-300">{viewKey.name}</h3>
                  <p className="text-[10px] text-slate-400 font-sans">
                    Type: <span className="uppercase font-bold text-white">{viewKey.type}</span> • TTL: {formatTTL(viewKey.ttl)}
                  </p>
                </div>
              </div>
              <button onClick={() => setViewKey(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-semibold">Cached In-Memory Value:</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setBeautify(!beautify)}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold"
                  >
                    {beautify ? 'Raw View' : 'Beautify JSON'}
                  </button>
                  <button
                    onClick={() => handleCopy(typeof viewKey.value === 'object' ? JSON.stringify(viewKey.value, null, 2) : String(viewKey.value))}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 text-[10px] font-bold flex items-center space-x-1"
                  >
                    {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{isCopied ? 'Copied!' : 'Copy Value'}</span>
                  </button>
                </div>
              </div>

              <pre className="bg-slate-950 border border-slate-800 p-4 rounded-xl font-mono text-xs overflow-x-auto max-h-96 text-cyan-300 select-all">
                {beautify && typeof viewKey.value === 'object'
                  ? JSON.stringify(viewKey.value, null, 2)
                  : String(typeof viewKey.value === 'object' ? JSON.stringify(viewKey.value) : viewKey.value)}
              </pre>
            </div>

            {/* Footer */}
            <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/40 flex justify-end">
              <button
                onClick={() => setViewKey(null)}
                className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Key Modal */}
      {deleteModalKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl text-slate-100 space-y-4">
            <div className="flex items-center space-x-3 text-rose-400">
              <ShieldAlert className="w-6 h-6" />
              <h3 className="font-bold text-base">Evict Redis Key</h3>
            </div>
            <p className="text-xs text-slate-300">
              Are you sure you want to remove <span className="font-mono font-bold text-rose-300">{deleteModalKey}</span> from Redis cache? Next request will reload fresh data from PostgreSQL.
            </p>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setDeleteModalKey(null)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteKey(deleteModalKey)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
              >
                Confirm Eviction
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Flush Prefix Modal */}
      {isFlushPrefixModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl text-slate-100 space-y-4">
            <div className="flex items-center space-x-3 text-amber-400">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="font-bold text-base">Flush Prefix: {isFlushPrefixModal}*</h3>
            </div>
            <p className="text-xs text-slate-300">
              This will remove all keys under prefix <span className="font-mono font-bold text-amber-300">{isFlushPrefixModal}*</span>. All cached entities under this namespace will be invalidated immediately.
            </p>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setIsFlushPrefixModal(null)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={() => handleFlushPrefix(isFlushPrefixModal)}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-black text-xs font-bold"
              >
                Flush Namespace
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
