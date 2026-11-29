import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  BarChart3, 
  Database, 
  Users, 
  ShieldCheck, 
  Building2, 
  History, 
  Wrench, 
  ExternalLink,
  ChevronRight,
  Layers,
  Server,
  Radio
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  theme: 'dark' | 'light' | 'aurora';
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  theme,
}) => {
  const { t } = useTranslation();
  const isDark = theme === 'dark' || theme === 'aurora';

  const menuItems = [
    {
      id: 'OVERVIEW',
      label: t('nav.overview', 'Overview & Analytics'),
      icon: BarChart3,
      badge: 'Live',
    },
    {
      id: 'MASTERS',
      label: t('nav.masters', 'Unified Masters'),
      icon: Database,
      badge: '7 Types',
    },
    {
      id: 'ADMINS',
      label: t('nav.admins', 'Admins & Staff'),
      icon: Users,
      badge: 'RBAC',
    },
    {
      id: 'RBAC',
      label: t('nav.rbac', 'RBAC & Permissions'),
      icon: ShieldCheck,
      badge: '30+ Slabs',
    },
    {
      id: 'GARAGES',
      label: t('nav.garages', 'Workshop Network'),
      icon: Building2,
      badge: '18 Active',
    },
    {
      id: 'AUDIT_LOGS',
      label: t('nav.auditLogs', 'Security & Audit Logs'),
      icon: History,
      badge: null,
    },
    {
      id: 'REDIS_GROUND',
      label: t('nav.redisGround', 'Redis Playground'),
      icon: Server,
      badge: 'Upstash',
    },
    {
      id: 'GLOBAL_NOTICE',
      label: t('nav.globalNotice', 'Global Notices'),
      icon: Radio,
      badge: 'Live',
    },
  ];

  return (
    <aside className={`w-64 border-r flex flex-col justify-between shrink-0 transition-colors ${
      theme === 'aurora'
        ? 'bg-slate-950/80 border-white/10 text-slate-100'
        : theme === 'dark'
        ? 'bg-zinc-950 border-zinc-800 text-zinc-100'
        : 'bg-slate-50 border-slate-200 text-slate-900'
    }`}>
      {/* Top Brand Block */}
      <div>
        <div className={`p-5 border-b flex items-center space-x-3 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 font-black text-lg">
            M
          </div>
          <div>
            <h1 className="font-extrabold text-sm tracking-wide leading-tight bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              MotoClaim ERP
            </h1>
            <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mt-0.5">
              Super Admin v2.0
            </p>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="p-3 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-between group cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20'
                    : isDark
                    ? 'hover:bg-white/5 text-slate-400 hover:text-white'
                    : 'hover:bg-slate-200/70 text-slate-700 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-cyan-400 group-hover:scale-110 transition'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : isDark
                      ? 'bg-white/5 text-slate-400 border border-white/10'
                      : 'bg-slate-200 text-slate-700'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Footer Links */}
      <div className={`p-4 border-t space-y-2 text-xs text-slate-400 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
        <a
          href="https://erp.ejk.co.in"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition text-slate-300 font-semibold"
        >
          <span className="flex items-center gap-1.5">
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            <span>Open Workshop Portal</span>
          </span>
          <ChevronRight className="w-3.5 h-3.5" />
        </a>
        <div className="text-[10px] text-center text-slate-500 font-mono mt-2">
          MotoClaimERP Cloud Engine v2.0
        </div>
      </div>
    </aside>
  );
};
