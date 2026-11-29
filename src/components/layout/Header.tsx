import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Globe, 
  Moon, 
  Sun, 
  Sparkles, 
  ShieldCheck, 
  Bell, 
  Activity, 
  CheckCircle2,
  Database,
  Wrench
} from 'lucide-react';

interface HeaderProps {
  theme: 'dark' | 'light' | 'aurora';
  onThemeChange: (theme: 'dark' | 'light' | 'aurora') => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onThemeChange,
  activeSection,
}) => {
  const { t, i18n } = useTranslation();
  const isDark = theme === 'dark' || theme === 'aurora';

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'hi' ? 'en' : 'hi');
  };

  return (
    <header className={`h-16 border-b px-6 flex items-center justify-between sticky top-0 z-30 backdrop-blur-xl transition-colors ${
      theme === 'aurora'
        ? 'bg-slate-900/80 border-white/10 text-slate-100'
        : theme === 'dark'
        ? 'bg-zinc-900/90 border-zinc-800 text-zinc-100'
        : 'bg-white/90 border-slate-200 text-slate-900'
    }`}>
      {/* Left: Active Section Breadcrumb */}
      <div className="flex items-center space-x-3">
        <span className="font-extrabold text-sm tracking-wide bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent uppercase">
          Super Admin Console
        </span>
        <span className="text-slate-500">/</span>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
          {activeSection}
        </span>
      </div>

      {/* Right: Controls & Health Status */}
      <div className="flex items-center space-x-3">
        {/* Real-time System Status Pill */}
        <div className="hidden lg:flex items-center space-x-2 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Neon DB & Upstash TLS Connected</span>
        </div>

        {/* Back to ERP Platform */}
        <a
          href="/"
          className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition ${
            isDark
              ? 'bg-white/5 border-white/10 hover:bg-white/10 text-cyan-300'
              : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-cyan-700'
          }`}
          title="Return to Workshop ERP"
        >
          <Wrench className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden md:inline">Workshop ERP</span>
        </a>

        {/* Language Switcher */}
        <button
          onClick={toggleLanguage}
          className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition ${
            isDark
              ? 'bg-white/5 border-white/10 hover:bg-white/10 text-white'
              : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-800'
          }`}
          title="Switch Language"
        >
          <Globe className="w-3.5 h-3.5 text-cyan-400" />
          <span>{i18n.language === 'hi' ? 'हिंदी' : 'EN'}</span>
        </button>

        {/* Theme Switcher */}
        <div className={`flex items-center rounded-lg p-0.5 border ${
          isDark ? 'bg-white/5 border-white/10' : 'bg-slate-100 border-slate-200'
        }`}>
          <button
            onClick={() => onThemeChange('dark')}
            className={`p-1.5 rounded ${theme === 'dark' ? 'bg-cyan-500 text-white' : 'text-slate-400 hover:text-white'}`}
            title="Dark Theme"
          >
            <Moon className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onThemeChange('light')}
            className={`p-1.5 rounded ${theme === 'light' ? 'bg-cyan-500 text-white' : 'text-slate-400 hover:text-slate-900'}`}
            title="Light Theme"
          >
            <Sun className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onThemeChange('aurora')}
            className={`p-1.5 rounded ${theme === 'aurora' ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white' : 'text-slate-400 hover:text-white'}`}
            title="Aurora Glass"
          >
            <Sparkles className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Super Admin User Chip */}
        <div className={`flex items-center space-x-2 pl-3 border-l ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-md shadow-cyan-500/20">
            FS
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-xs font-bold leading-tight">Faizal Saleem</div>
            <div className="text-[10px] font-mono text-cyan-400 font-bold">SUPER_ADMIN</div>
          </div>
        </div>
      </div>
    </header>
  );
};
