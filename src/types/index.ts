export type MasterContentType = 
  | 'PARTS' 
  | 'SERVICES' 
  | 'MAKES' 
  | 'MODELS' 
  | 'FUEL_TYPES' 
  | 'PART_SECTIONS' 
  | 'INSURERS' 
  | 'CUSTOM';

export interface MasterItem {
  id: string;
  contentType: MasterContentType;
  code: string;
  name: string;
  category?: string;
  hsnSac?: string;
  gstRate?: number;
  basePrice?: number;
  attributes: Record<string, any>;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type RoleType = 
  | 'SUPER_ADMIN' 
  | 'ADMIN' 
  | 'SALES_ADMIN' 
  | 'SUPPORT' 
  | 'RESELLER' 
  | 'GARAGE_ADMIN' 
  | 'GARAGE_OPERATOR' 
  | 'AUDITOR' 
  | 'CUSTOM';

export interface AdminUser {
  id: string;
  tenantId: string;
  username: string;
  email: string;
  fullName: string;
  phone: string;
  role: RoleType;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  assignedGarages: string[];
  permissions: Record<string, boolean>;
  lastLogin?: string;
  createdAt: string;
}

export interface PermissionItem {
  code: string;
  name: string;
  module: string;
  description: string;
}

export interface RoleDefinition {
  code: string;
  name: string;
  description: string;
  isSystem: boolean;
  permissions: Record<string, boolean>;
  userCount: number;
}

export interface PlatformAnalytics {
  totalTurnover: number;
  totalGstTax: number;
  totalInvoices: number;
  totalJobCards: number;
  activeGarages: number;
  avgClaimAmount: number;
  avgTurnAroundDays: number;
  insurerShare: { name: string; sharePct: number; claimsCount: number; amount: number }[];
  monthlyTrend: { month: string; turnover: number; claims: number }[];
  garageLeaderboard: { id: string; name: string; city: string; turnover: number; invoicesCount: number }[];
}
