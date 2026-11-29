export type MasterContentType = 
  | 'PARTS' 
  | 'SERVICES' 
  | 'MAKES' 
  | 'MODELS' 
  | 'FUEL_TYPES' 
  | 'PART_SECTIONS' 
  | 'INSURERS' 
  | 'DOCUMENT_TYPES'
  | 'STATES'
  | 'CUSTOM';

export interface MasterItem {
  id: string;
  contentType: MasterContentType;
  code: string;
  name: string;
  content?: string;
  parentUid?: string;
  category?: string;
  hsnSac?: string;
  gstRate?: number;
  basePrice?: number;
  attributes: Record<string, any>;
  sortIndex?: number;
  isActive: boolean;
  status?: 'active' | 'inactive';
  translations?: Record<string, { name: string; content?: string }>;
  createdAt: string;
  updatedAt: string;
}

export type RoleType = 
  | 'SUPER_ADMIN' 
  | 'ADMIN' 
  | 'GARAGE_ADMIN'
  | 'GARAGE_OPERATOR'
  | 'WORKSHOP_ADMIN' 
  | 'CLAIMS_SPECIALIST' 
  | 'BILLING_EXECUTIVE' 
  | 'OPERATOR' 
  | 'INVENTORY_MANAGER' 
  | 'AUDITOR' 
  | 'SALES_ADMIN'
  | 'SUPPORT'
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
  permissions: {
    all?: boolean;
    sidebar?: string[];
    actions?: string[];
    modules?: Record<string, any>;
  };
  twoFactorEnabled?: boolean;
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
  permissions: {
    all?: boolean;
    sidebar?: string[];
    actions?: string[];
    modules?: Record<string, any>;
    widgets?: string[];
  };
  userCount: number;
}

export interface AuditLog {
  id: string;
  tenantId?: string;
  userId?: string;
  userName?: string;
  userEmail?: string;
  userRole?: string;
  action: string;
  entity: string;
  entityId?: string;
  oldValues?: any;
  newValues?: any;
  details?: any;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}

export interface RedisKeyInfo {
  name: string;
  prefix: string;
  type: 'string' | 'hash' | 'zset' | 'set' | 'list';
  ttl: number; // in seconds, -1 if no expiry
  size?: number; // in bytes
}

export interface RedisStats {
  version: string;
  usedMemoryHuman: string;
  connectedClients: number;
  totalKeys: number;
  uptimeDays: number;
  hitRate: number;
}

export interface GlobalNotice {
  title: string;
  message: string;
  level: 'info' | 'warning' | 'danger' | 'success';
  isActive: boolean;
  targetAudience: 'ALL' | 'GARAGES' | 'OPERATORS';
  updatedAt: string;
  updatedBy?: string;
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
