import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  BarChart3, 
  TrendingUp, 
  Receipt, 
  Wrench, 
  Clock, 
  DollarSign, 
  Download, 
  Building2, 
  Shield, 
  PieChart, 
  Calendar,
  Layers
} from 'lucide-react';
import { AnalyticsService } from '../../services/analyticsService';

export const AnalyticsDashboard: React.FC = () => {
  const { t } = useTranslation();
  const metrics = useMemo(() => AnalyticsService.getOverviewMetrics(), []);

  const handleExportReport = () => {
    const rows = [
      ['Metric', 'Value'],
      ['Total System Turnover (INR)', metrics.totalTurnover.toString()],
      ['Total GST Collected (INR)', metrics.totalGstTax.toString()],
      ['Total Finalized Invoices', metrics.totalInvoices.toString()],
      ['Active Job Cards', metrics.totalJobCards.toString()],
      ['Active Garages', metrics.activeGarages.toString()],
      ['Average Claim Value (INR)', metrics.avgClaimAmount.toString()],
      ['Average Repair TAT (Days)', metrics.avgTurnAroundDays.toString()],
    ];
    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map(r => r.join(',')).join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `motoclaimerp_analytics_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 backdrop-blur-xl">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-cyan-400" />
            <span>{t('analytics.title', 'System-Wide Performance & Telemetry')}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Aggregated operational metrics, financial turnover, and claim settlements across all registered workshops
          </p>
        </div>

        <button
          onClick={handleExportReport}
          className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 transition shadow-lg shadow-cyan-500/20 flex items-center gap-1.5 cursor-pointer w-full sm:w-auto justify-center"
        >
          <Download className="w-4 h-4" />
          <span>Export Financial Audit Report</span>
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Total Turnover */}
        <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-md">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
            <span>Total Turnover</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-lg sm:text-xl font-extrabold font-mono text-emerald-400 mt-2">
            ₹ {(metrics.totalTurnover / 100000).toFixed(2)} L
          </div>
          <div className="text-[10px] text-emerald-500/90 font-medium mt-1">Across 18 workshops</div>
        </div>

        {/* GST Tax Collected */}
        <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-md">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
            <span>GST Collected</span>
            <Receipt className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-lg sm:text-xl font-extrabold font-mono text-cyan-400 mt-2">
            ₹ {(metrics.totalGstTax / 100000).toFixed(2)} L
          </div>
          <div className="text-[10px] text-cyan-500/90 font-medium mt-1">CGST + SGST + IGST</div>
        </div>

        {/* Invoices */}
        <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-md">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
            <span>Invoices</span>
            <TrendingUp className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-lg sm:text-xl font-extrabold font-mono text-white mt-2">
            {metrics.totalInvoices}
          </div>
          <div className="text-[10px] text-slate-400 font-medium mt-1">Statutory Tax Invoices</div>
        </div>

        {/* Active Job Cards */}
        <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-md">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
            <span>Active Repairs</span>
            <Wrench className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-lg sm:text-xl font-extrabold font-mono text-amber-400 mt-2">
            {metrics.totalJobCards}
          </div>
          <div className="text-[10px] text-amber-500/90 font-medium mt-1">Vehicles on Floor</div>
        </div>

        {/* Avg Claim Amount */}
        <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-md">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
            <span>Avg Claim</span>
            <Shield className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-lg sm:text-xl font-extrabold font-mono text-purple-400 mt-2">
            ₹ {metrics.avgClaimAmount.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-purple-500/90 font-medium mt-1">Per Claim Settlement</div>
        </div>

        {/* Turn Around Time */}
        <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-md">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
            <span>Avg TAT</span>
            <Clock className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-lg sm:text-xl font-extrabold font-mono text-blue-400 mt-2">
            {metrics.avgTurnAroundDays} Days
          </div>
          <div className="text-[10px] text-blue-500/90 font-medium mt-1">Intake to Delivery</div>
        </div>
      </div>

      {/* Middle Grid: Monthly Trends & Insurer Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Revenue Trend Visual */}
        <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-sm text-white">Monthly Revenue Progression</h3>
              <p className="text-[11px] text-slate-400">Total workshop billings over past 6 months</p>
            </div>
            <Calendar className="w-4 h-4 text-cyan-400" />
          </div>

          <div className="space-y-3 mt-4">
            {metrics.monthlyTrend.map((m) => {
              const maxTurnover = 2000000;
              const pct = Math.min(100, Math.round((m.turnover / maxTurnover) * 100));

              return (
                <div key={m.month} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-300">{m.month}</span>
                    <span className="font-mono font-bold text-emerald-400">
                      ₹ {(m.turnover / 100000).toFixed(2)} Lakh ({m.claims} claims)
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-zinc-800 overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Insurer Share Visual */}
        <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-sm text-white">Insurer Claim Distribution</h3>
              <p className="text-[11px] text-slate-400">Top motor insurance companies by volume & settlement</p>
            </div>
            <PieChart className="w-4 h-4 text-purple-400" />
          </div>

          <div className="space-y-3 mt-4">
            {metrics.insurerShare.map((ins) => (
              <div key={ins.name} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-300 truncate max-w-xs">{ins.name}</span>
                  <span className="font-mono font-bold text-purple-400">{ins.sharePct}% ({ins.claimsCount})</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-zinc-800 overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                    style={{ width: `${ins.sharePct * 2}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Workshop Leaderboard Table */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-zinc-800 bg-zinc-950/70 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-cyan-400" />
              <span>Workshop Network Leaderboard</span>
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Top performing repair centers by claim turnover</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/90 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Workshop Name</th>
                <th className="py-3 px-4">City / Region</th>
                <th className="py-3 px-4">Total Invoices</th>
                <th className="py-3 px-4 text-right">Gross Turnover</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-medium">
              {metrics.garageLeaderboard.map((g, idx) => (
                <tr key={g.id} className="hover:bg-zinc-800/30 transition">
                  <td className="py-3 px-4 font-mono font-bold text-cyan-400">
                    #{idx + 1}
                  </td>
                  <td className="py-3 px-4 text-white font-bold">
                    {g.name}
                  </td>
                  <td className="py-3 px-4 text-slate-300">
                    {g.city}
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-300">
                    {g.invoicesCount} Invoices
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-emerald-400">
                    ₹ {g.turnover.toLocaleString('en-IN')}.00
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
