import React, { useState, useEffect } from 'react';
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
  ChevronDown,
  Layers,
  Server,
  Radio,
  Tag,
  Car,
  Fuel,
  LayoutGrid,
  Shield,
  FileText,
  MapPin
} from 'lucide-react';
import { MasterService } from '../../services/masterService';
import { MasterContentType } from '../../types';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  theme: 'dark' | 'light' | 'aurora';
}

export const MASTER_SUBMENU_ITEMS: {
  id: string;
  label: string;
  icon: any;
  contentType: MasterContentType | 'ALL';
}[] = [
  { id: 'MASTERS_PARTS', label: 'Parts Catalog', icon: Wrench, contentType: 'PARTS' },
  { id: 'MASTERS_SERVICES', label: 'Services & Labour', icon: Tag, contentType: 'SERVICES' },
  { id: 'MASTERS_MAKES', label: 'Vehicle Makes', icon: Car, contentType: 'MAKES' },
  { id: 'MASTERS_MODELS', label: 'Models & Variants', icon: Layers, contentType: 'MODELS' },
  { id: 'MASTERS_FUEL_TYPES', label: 'Fuel Types', icon: Fuel, contentType: 'FUEL_TYPES' },
  { id: 'MASTERS_PART_SECTIONS', label: 'Part Sections', icon: LayoutGrid, contentType: 'PART_SECTIONS' },
  { id: 'MASTERS_INSURERS', label: 'Insurers', icon: Shield, contentType: 'INSURERS' },
  { id: 'MASTERS_DOCUMENT_TYPES', label: 'Document Types', icon: FileText, contentType: 'DOCUMENT_TYPES' },
  { id: 'MASTERS_STATES', label: 'States & UTs', icon: MapPin, contentType: 'STATES' },
  { id: 'MASTERS_ALL', label: 'All Masters (Unified)', icon: Database, contentType: 'ALL' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  theme,
}) => {
  const { t } = useTranslation();
  const isDark = theme === 'dark' || theme === 'aurora';

  // Submenu toggle state
  const isMastersActive = currentTab.startsWith('MASTERS') || currentTab === 'MASTERS';
  const [isMastersOpen, setIsMastersOpen] = useState<boolean>(true);

  // Auto-expand masters submenu if a masters page is active
  useEffect(() => {
    if (isMastersActive) {
      setIsMastersOpen(true);
    }
  }, [isMastersActive]);

  const counts = MasterService.getContentTypeCounts();
  const totalMasterCount = Object.values(counts).reduce((a, b) => a + b, 0);

  const primaryMenuItems = [
    {
      id: 'OVERVIEW',
      label: t('nav.overview', 'Overview & Analytics'),
      icon: BarChart3,
      badge: 'Live',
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
      badge: '4-Tier',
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
    <aside className={`w-64 border-r flex flex-col justify-between shrink-0 transition-colors select-none ${
      theme === 'aurora'
        ? 'bg-slate-950/80 border-white/10 text-slate-100'
        : theme === 'dark'
        ? 'bg-zinc-950 border-zinc-800 text-zinc-100'
        : 'bg-slate-50 border-slate-200 text-slate-900'
    }`}>
      {/* Top Brand Block */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className={`p-5 border-b flex items-center space-x-3 shrink-0 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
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

        {/* Scrollable Navigation List */}
        <nav className="p-3 space-y-1 overflow-y-auto flex-1 scrollbar-thin">
          {/* Overview item */}
          {primaryMenuItems.slice(0, 1).map((item) => {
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

          {/* ======================================================== */}
          {/* EXPANDABLE MASTERS GROUP WITH SUB-MENU FOR EACH TYPE     */}
          {/* ======================================================== */}
          <div className="pt-1.5 pb-1">
            <button
              type="button"
              onClick={() => {
                const nextState = !isMastersOpen;
                setIsMastersOpen(nextState);
                if (nextState && !isMastersActive) {
                  onSelectTab('MASTERS_PARTS');
                }
              }}
              className={`w-full px-3 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-between group cursor-pointer border ${
                isMastersActive
                  ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                  : isDark
                  ? 'bg-white/[0.02] border-white/5 hover:bg-white/5 text-slate-300 hover:text-white'
                  : 'bg-slate-100 border-slate-200 hover:bg-slate-200/70 text-slate-800'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Database className={`w-4 h-4 ${isMastersActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-cyan-400'} transition`} />
                <span className="font-extrabold tracking-wide">Masters</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-zinc-800/80 text-cyan-300 border border-cyan-500/20 font-bold">
                  9 Types
                </span>
                {isMastersOpen ? (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                )}
              </div>
            </button>

            {/* Sub-menu Items */}
            {isMastersOpen && (
              <div className="mt-1 ml-3 pl-2.5 border-l-2 border-cyan-500/20 space-y-0.5 animate-in fade-in duration-200">
                {MASTER_SUBMENU_ITEMS.map((sub) => {
                  const SubIcon = sub.icon;
                  const isSubActive = currentTab === sub.id || (sub.id === 'MASTERS_ALL' && currentTab === 'MASTERS');
                  const count = sub.contentType === 'ALL' ? totalMasterCount : (counts[sub.contentType] || 0);

                  return (
                    <button
                      key={sub.id}
                      onClick={() => onSelectTab(sub.id)}
                      className={`w-full px-2.5 py-1.5 rounded-lg text-xs font-medium transition flex items-center justify-between group cursor-pointer ${
                        isSubActive
                          ? 'bg-cyan-500/20 text-cyan-200 font-bold border border-cyan-500/40 shadow-sm shadow-cyan-500/10'
                          : isDark
                          ? 'text-slate-400 hover:text-white hover:bg-white/5'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                      }`}
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <SubIcon className={`w-3.5 h-3.5 shrink-0 ${isSubActive ? 'text-cyan-300' : 'text-slate-500 group-hover:text-cyan-400'} transition`} />
                        <span className="truncate">{sub.label}</span>
                      </div>
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-md shrink-0 ml-1 ${
                        isSubActive 
                          ? 'bg-cyan-400/20 text-cyan-200 font-bold' 
                          : 'text-slate-500 bg-zinc-800/60'
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Remaining Primary Menu Items */}
          {primaryMenuItems.slice(1).map((item) => {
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
      <div className={`p-4 border-t space-y-2 text-xs text-slate-400 shrink-0 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
        <a
          href="https://erp.ejk.co.in"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition text-slate-300 font-semibold cursor-pointer"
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
