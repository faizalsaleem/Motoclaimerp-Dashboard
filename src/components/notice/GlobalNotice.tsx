import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Send, 
  AlertTriangle, 
  Info, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  Radio, 
  Save, 
  Trash2,
  Users,
  Building2,
  ShieldCheck
} from 'lucide-react';
import { GlobalNotice } from '../../types';

const INITIAL_NOTICE: GlobalNotice = {
  title: 'Scheduled GSTN & NIC Portal Maintenance Window',
  message: 'Please be advised that the GST e-Way and NIC portal will undergo scheduled database maintenance this Sunday between 02:00 AM and 04:30 AM IST. Invoices generated during this interval will queue offline.',
  level: 'warning',
  isActive: true,
  targetAudience: 'ALL',
  updatedAt: '2026-11-29T14:15:00Z',
  updatedBy: 'Faizal Saleem (Super Admin)'
};

export const GlobalNoticeView: React.FC = () => {
  const [notice, setNotice] = useState<GlobalNotice>(() => {
    const raw = localStorage.getItem('motoclaimerp_global_notice');
    if (raw) {
      try { return JSON.parse(raw); } catch {}
    }
    return INITIAL_NOTICE;
  });

  const [title, setTitle] = useState(notice.title);
  const [message, setMessage] = useState(notice.message);
  const [level, setLevel] = useState<'info' | 'warning' | 'danger' | 'success'>(notice.level);
  const [isActive, setIsActive] = useState(notice.isActive);
  const [targetAudience, setTargetAudience] = useState<'ALL' | 'GARAGES' | 'OPERATORS'>(notice.targetAudience);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    const updated: GlobalNotice = {
      title,
      message,
      level,
      isActive,
      targetAudience,
      updatedAt: new Date().toISOString(),
      updatedBy: 'Super Admin (Live Session)'
    };
    setNotice(updated);
    localStorage.setItem('motoclaimerp_global_notice', JSON.stringify(updated));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleClear = () => {
    if (window.confirm('Deactivate and clear the global broadcast notice?')) {
      const cleared: GlobalNotice = {
        title: '',
        message: '',
        level: 'info',
        isActive: false,
        targetAudience: 'ALL',
        updatedAt: new Date().toISOString(),
        updatedBy: 'Super Admin'
      };
      setNotice(cleared);
      setTitle('');
      setMessage('');
      setIsActive(false);
      localStorage.setItem('motoclaimerp_global_notice', JSON.stringify(cleared));
    }
  };

  const getLevelBadge = (lvl: string) => {
    switch (lvl) {
      case 'danger': return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
      case 'warning': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      case 'success': return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      default: return 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 text-black shadow-lg shadow-amber-500/20 font-black">
            <Radio className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <span>Platform Global Notice (Broadcast)</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${getLevelBadge(level)}`}>
                {isActive ? 'BROADCAST ACTIVE' : 'SILENCED'}
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 font-mono">
              Real-time Redis Broadcast Channel • Key: <span className="text-amber-400 font-bold">notice:global</span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {savedSuccess && (
            <span className="text-xs text-emerald-400 font-bold flex items-center space-x-1 animate-pulse">
              <CheckCircle2 className="w-4 h-4" />
              <span>Published to Redis!</span>
            </span>
          )}
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-black shadow-lg shadow-amber-500/20 transition flex items-center space-x-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Publish Broadcast</span>
          </button>
        </div>
      </div>

      {/* Live Preview Stage */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-slate-400 px-1">
          <span className="flex items-center space-x-1.5">
            <Eye className="w-4 h-4 text-cyan-400" />
            <span>Live Workshop Preview (How it renders to garages):</span>
          </span>
          <span className="text-[10px] font-mono text-slate-500">
            Target: {targetAudience} • Status: {isActive ? 'Showing' : 'Hidden'}
          </span>
        </div>

        {isActive && title ? (
          <div className={`p-4 rounded-2xl border shadow-lg transition-all ${
            level === 'danger'
              ? 'bg-rose-950/40 border-rose-500/50 text-rose-100'
              : level === 'warning'
              ? 'bg-amber-950/40 border-amber-500/50 text-amber-100'
              : level === 'success'
              ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100'
              : 'bg-cyan-950/40 border-cyan-500/50 text-cyan-100'
          }`}>
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-xl bg-white/10 shrink-0 mt-0.5">
                {level === 'danger' ? (
                  <AlertTriangle className="w-5 h-5 text-rose-400" />
                ) : level === 'warning' ? (
                  <Bell className="w-5 h-5 text-amber-400" />
                ) : level === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : (
                  <Info className="w-5 h-5 text-cyan-400" />
                )}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm tracking-wide">{title}</h4>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-black/40 font-bold">
                    {level} alert
                  </span>
                </div>
                <p className="text-xs leading-relaxed opacity-90">{message}</p>
                <div className="pt-2 text-[10px] opacity-75 font-mono flex items-center justify-between border-t border-white/10">
                  <span>Broadcast by MotoClaimERP Central Support</span>
                  <span>Active across all connected web and mobile terminals</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 text-center text-slate-500 text-xs">
            Notice is currently inactive or empty. Enable switch below to broadcast.
          </div>
        )}
      </div>

      {/* Notice Configuration Form Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5 text-xs">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h3 className="font-bold text-sm text-white">Notice Parameters & Channel Targeting</h3>
          <div className="flex items-center space-x-3">
            <span className="text-slate-400">Broadcast Switch:</span>
            <button
              onClick={() => setIsActive(!isActive)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition flex items-center space-x-1 ${
                isActive
                  ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-800 text-slate-400 border border-slate-700'
              }`}
            >
              {isActive ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
              <span>{isActive ? 'ACTIVE (BROADCASTING)' : 'INACTIVE (PAUSED)'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-bold text-slate-300 block mb-1.5">Broadcast Title / Headline</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Scheduled GSTN Portal Downtime Notice..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white font-medium focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-300 block mb-1.5">Notice Alert Level</label>
              <select
                value={level}
                onChange={e => setLevel(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white font-medium focus:ring-1 focus:ring-amber-500 transition"
              >
                <option value="info">Info (Blue)</option>
                <option value="warning">Warning (Amber)</option>
                <option value="danger">Critical (Rose)</option>
                <option value="success">Success (Emerald)</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1.5">Target Audience</label>
              <select
                value={targetAudience}
                onChange={e => setTargetAudience(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white font-medium focus:ring-1 focus:ring-amber-500 transition"
              >
                <option value="ALL">All Garages & Staff</option>
                <option value="GARAGES">Garage Admins Only</option>
                <option value="OPERATORS">Job Card Staff Only</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <label className="font-bold text-slate-300 block mb-1.5">Notice Detailed Body</label>
          <textarea
            rows={4}
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Type comprehensive explanation, affected time range, instructions for operators, or helpline contacts..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white font-medium focus:ring-1 focus:ring-amber-500 transition"
          />
        </div>

        <div className="pt-2 flex justify-between items-center border-t border-slate-800">
          <button
            onClick={handleClear}
            className="px-3.5 py-1.5 rounded-xl border border-slate-800 hover:border-rose-500/40 text-slate-400 hover:text-rose-400 transition flex items-center space-x-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Notice</span>
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-black shadow-lg shadow-amber-500/20 transition flex items-center space-x-1.5 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save & Sync to Redis</span>
          </button>
        </div>
      </div>
    </div>
  );
};
