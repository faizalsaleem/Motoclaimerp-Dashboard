import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { MastersManager } from './components/masters/MastersManager';
import { AdminUserManager } from './components/admins/AdminUserManager';
import { RBACMatrix } from './components/rbac/RBACMatrix';
import { AnalyticsDashboard } from './components/analytics/AnalyticsDashboard';
import { GarageFleetManager } from './components/garages/GarageFleetManager';
import { AuditLogsView } from './components/audit/AuditLogsView';
import { RedisGround } from './components/redis/RedisGround';
import { GlobalNoticeView } from './components/notice/GlobalNotice';

export default function App() {
  const { t } = useTranslation();
  const [theme, setTheme] = useState<'dark' | 'light' | 'aurora'>('aurora');
  const [activeTab, setActiveTab] = useState<string>('OVERVIEW');

  // Keyboard Navigation Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey) {
        if (e.key.toLowerCase() === 'o') setActiveTab('OVERVIEW');
        if (e.key.toLowerCase() === 'm') setActiveTab('MASTERS');
        if (e.key.toLowerCase() === 'u') setActiveTab('ADMINS');
        if (e.key.toLowerCase() === 'r') setActiveTab('RBAC');
        if (e.key.toLowerCase() === 'g') setActiveTab('GARAGES');
        if (e.key.toLowerCase() === 'l') setActiveTab('AUDIT_LOGS');
        if (e.key.toLowerCase() === 'k') setActiveTab('REDIS_GROUND');
        if (e.key.toLowerCase() === 'n') setActiveTab('GLOBAL_NOTICE');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getSectionTitle = () => {
    switch (activeTab) {
      case 'OVERVIEW': return 'Overview & Analytics';
      case 'MASTERS_PARTS': return 'Masters: OEM Parts Catalog';
      case 'MASTERS_SERVICES': return 'Masters: Services & Labour Operations';
      case 'MASTERS_MAKES': return 'Masters: Vehicle Makes & Brands';
      case 'MASTERS_MODELS': return 'Masters: Vehicle Models & Variants';
      case 'MASTERS_FUEL_TYPES': return 'Masters: Fuel & Powertrain Types';
      case 'MASTERS_PART_SECTIONS': return 'Masters: Vehicle Part Sections';
      case 'MASTERS_INSURERS': return 'Masters: Insurance Companies & TPAs';
      case 'MASTERS_DOCUMENT_TYPES': return 'Masters: Claim Document Types & KYC';
      case 'MASTERS_STATES': return 'Masters: States & Union Territories';
      case 'MASTERS_ALL':
      case 'MASTERS': return 'Masters: Unified Platform Masters';
      case 'ADMINS': return 'Administrators & Staff';
      case 'RBAC': return 'RBAC & Permission Matrix';
      case 'GARAGES': return 'Workshop Network Fleet';
      case 'AUDIT_LOGS': return 'Security & Audit Logs';
      case 'REDIS_GROUND': return 'Redis Playground & Telemetry';
      case 'GLOBAL_NOTICE': return 'Global Broadcast Notice';
      default: return 'Super Admin Console';
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 relative overflow-hidden ${
      theme === 'aurora'
        ? 'bg-slate-950 text-slate-100'
        : theme === 'dark'
        ? 'bg-zinc-950 text-zinc-100'
        : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Aurora Ambient Ambient Background Glow */}
      {theme === 'aurora' && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-600/15 rounded-full blur-[140px]" />
          <div className="absolute top-1/3 -right-32 w-[32rem] h-[32rem] bg-indigo-600/15 rounded-full blur-[160px]" />
          <div className="absolute -bottom-32 left-1/4 w-[28rem] h-[28rem] bg-purple-600/15 rounded-full blur-[140px]" />
        </div>
      )}

      {/* Main Layout Container */}
      <div className="flex flex-1 relative z-10 overflow-hidden">
        {/* Left Navigation Sidebar */}
        <Sidebar
          currentTab={activeTab}
          onSelectTab={setActiveTab}
          theme={theme}
        />

        {/* Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Top Header */}
          <Header
            theme={theme}
            onThemeChange={setTheme}
            activeSection={getSectionTitle()}
          />

          {/* Dynamic Scrollable Workspace */}
          <main className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
            {activeTab === 'OVERVIEW' && <AnalyticsDashboard />}

            {/* Dedicated Masters Pages */}
            {activeTab === 'MASTERS_PARTS' && <MastersManager forcedType="PARTS" />}
            {activeTab === 'MASTERS_SERVICES' && <MastersManager forcedType="SERVICES" />}
            {activeTab === 'MASTERS_MAKES' && <MastersManager forcedType="MAKES" />}
            {activeTab === 'MASTERS_MODELS' && <MastersManager forcedType="MODELS" />}
            {activeTab === 'MASTERS_FUEL_TYPES' && <MastersManager forcedType="FUEL_TYPES" />}
            {activeTab === 'MASTERS_PART_SECTIONS' && <MastersManager forcedType="PART_SECTIONS" />}
            {activeTab === 'MASTERS_INSURERS' && <MastersManager forcedType="INSURERS" />}
            {activeTab === 'MASTERS_DOCUMENT_TYPES' && <MastersManager forcedType="DOCUMENT_TYPES" />}
            {activeTab === 'MASTERS_STATES' && <MastersManager forcedType="STATES" />}
            {(activeTab === 'MASTERS_ALL' || activeTab === 'MASTERS') && <MastersManager forcedType="ALL" />}

            {/* Other System Consoles */}
            {activeTab === 'ADMINS' && <AdminUserManager />}
            {activeTab === 'RBAC' && <RBACMatrix />}
            {activeTab === 'GARAGES' && <GarageFleetManager />}
            {activeTab === 'AUDIT_LOGS' && <AuditLogsView />}
            {activeTab === 'REDIS_GROUND' && <RedisGround />}
            {activeTab === 'GLOBAL_NOTICE' && <GlobalNoticeView />}
          </main>
        </div>
      </div>
    </div>
  );
}
