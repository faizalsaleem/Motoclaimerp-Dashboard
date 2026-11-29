import { PlatformAnalytics } from '../types';

export const AnalyticsService = {
  getOverviewMetrics(): PlatformAnalytics {
    return {
      totalTurnover: 14825400.00,
      totalGstTax: 2668572.00,
      totalInvoices: 1428,
      totalJobCards: 184,
      activeGarages: 18,
      avgClaimAmount: 18450.00,
      avgTurnAroundDays: 4.2,
      insurerShare: [
        { name: 'ICICI Lombard General Insurance', sharePct: 28.5, claimsCount: 407, amount: 4225239.00 },
        { name: 'HDFC ERGO General Insurance', sharePct: 22.4, claimsCount: 320, amount: 3320889.00 },
        { name: 'Bajaj Allianz General Insurance', sharePct: 16.8, claimsCount: 240, amount: 2490667.00 },
        { name: 'Tata AIG General Insurance', sharePct: 14.1, claimsCount: 201, amount: 2090381.00 },
        { name: 'Go Digit General Insurance', sharePct: 9.6, claimsCount: 137, amount: 1423238.00 },
        { name: 'The New India Assurance (PSU)', sharePct: 8.6, claimsCount: 123, amount: 1274986.00 },
      ],
      monthlyTrend: [
        { month: 'Jun 2026', turnover: 1045000, claims: 102 },
        { month: 'Jul 2026', turnover: 1180000, claims: 115 },
        { month: 'Aug 2026', turnover: 1290000, claims: 128 },
        { month: 'Sep 2026', turnover: 1420000, claims: 139 },
        { month: 'Oct 2026', turnover: 1650000, claims: 164 },
        { month: 'Nov 2026', turnover: 1890000, claims: 184 },
      ],
      garageLeaderboard: [
        { id: 'b0000000-0000-0000-0000-000000000001', name: 'Brotech Automotive Solutions', city: 'New Delhi', turnover: 4280500, invoicesCount: 412 },
        { id: 'b0000000-0000-0000-0000-000000000002', name: 'Old Malik Motor Workshop', city: 'New Delhi', turnover: 3150200, invoicesCount: 305 },
        { id: 'b0000000-0000-0000-0000-000000000003', name: 'Apex Autocare & Dent Works', city: 'Gurugram', turnover: 2840000, invoicesCount: 278 },
        { id: 'b0000000-0000-0000-0000-000000000004', name: 'Kailash Bodyworks & Paint Lab', city: 'Noida', turnover: 2450000, invoicesCount: 236 },
        { id: 'b0000000-0000-0000-0000-000000000005', name: 'Royal Auto Collision Center', city: 'Faridabad', turnover: 2104700, invoicesCount: 197 },
      ],
    };
  },
};
