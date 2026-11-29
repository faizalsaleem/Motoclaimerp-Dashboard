import { PermissionItem, RoleDefinition } from '../types';

const ROLES_STORAGE_KEY = 'motoclaimerp_super_roles_v2';

export interface RBACPageItem {
  key: string;
  label: string;
  category: string;
  description: string;
}

export interface RBACActionItem {
  key: string;
  label: string;
  category: 'Workflow' | 'Financial' | 'Security' | 'System' | 'Maintenance' | 'Content' | 'Communication';
  description: string;
}

export interface RBACWidgetItem {
  key: string;
  label: string;
  description: string;
}

export const DASHBOARD_PAGES: RBACPageItem[] = [
  { key: 'dashboard', label: 'Dashboard Overview', category: 'Core', description: 'Executive dashboard, active statistics, and fleet turnover' },
  { key: 'masters', label: 'Polymorphic Masters', category: 'Catalog', description: 'Parts, labour, makes, models, fuels, and insurers catalog' },
  { key: 'garages', label: 'Garages & Workshops', category: 'Network', description: 'Onboarded workshop fleet, digital stamps, and statutory series' },
  { key: 'admins', label: 'Admins & Staff Accounts', category: 'Security', description: 'Super admins, tenant admins, and workshop personnel' },
  { key: 'rbac', label: 'Roles & Permissions', category: 'Security', description: 'Granular 4-tier RBAC definition and capability calibration' },
  { key: 'logs', label: 'Audit Trails & Logs', category: 'Audit', description: 'Comprehensive audit history, payload diffs, and actor tracking' },
  { key: 'redis', label: 'Redis Playground', category: 'System', description: 'Upstash Redis telemetry, TTL inspection, and cache namespace flushing' },
  { key: 'notice', label: 'Global Broadcast Notice', category: 'Communication', description: 'Emergency alerts and platform banner synchronization' },
  { key: 'invoices', label: 'GST Invoices & Split Engine', category: 'Operations', description: 'Multi-split invoices, GST compliance, and 20+ PDF templates' },
  { key: 'jobcards', label: 'Job Cards & Vehicle Intake', category: 'Operations', description: 'Vehicle check-in, repair status stages, and 4-view photos' },
  { key: 'estimates', label: 'Damage Estimates & Claims', category: 'Operations', description: 'Insurance survey estimates with rule-based depreciation' },
  { key: 'analytics', label: 'MIS Reports & Analytics', category: 'Reporting', description: 'GSTR-1 summaries, workshop gross margins, and claim metrics' },
];

export const RBAC_ACTIONS: RBACActionItem[] = [
  { key: 'create_master', label: 'Create Master Records', category: 'Content', description: 'Add new OEM parts, labour rates, brands, or insurers' },
  { key: 'update_master', label: 'Modify Master Records', category: 'Content', description: 'Update HSN/SAC, base prices, GST rates, and attributes' },
  { key: 'delete_master', label: 'Delete / Archive Masters', category: 'Maintenance', description: 'Archive or permanently remove catalog items' },
  { key: 'translate_master', label: 'Multilingual Translations', category: 'Content', description: 'Manage Hindi and regional name translations' },
  { key: 'manage_admins', label: 'Provision Staff Accounts', category: 'Security', description: 'Create and edit super/tenant admin users' },
  { key: 'manage_roles', label: 'Configure RBAC Matrix', category: 'Security', description: 'Create, modify, and delete custom platform roles' },
  { key: 'manage_garages', label: 'Register & Calibrate Garages', category: 'Maintenance', description: 'Configure workshop GSTIN, stamp coordinates, and prefix series' },
  { key: 'view_audit_logs', label: 'Inspect Audit Logs', category: 'Security', description: 'Access system-wide mutation trails and JSON state diffs' },
  { key: 'purge_logs', label: 'Purge Historical Logs', category: 'Security', description: 'Permanently prune audit log entries older than retention period' },
  { key: 'manage_redis', label: 'Inspect & Flush Redis', category: 'System', description: 'Purge cached master namespaces and view live Redis metrics' },
  { key: 'broadcast_notice', label: 'Broadcast System Notice', category: 'Communication', description: 'Publish banner notices directly to Redis notice:global' },
  { key: 'create_invoice', label: 'Generate GST Invoices', category: 'Financial', description: 'Calculate taxes and issue finalized tax invoices' },
  { key: 'approve_estimate', label: 'Approve Surveyor Estimates', category: 'Workflow', description: 'Sanction repair estimates and adjust customer excess' },
];

export const DASHBOARD_WIDGETS: RBACWidgetItem[] = [
  { key: 'total_garages', label: 'Total Registered Garages', description: 'Live workshop count and regional breakdown' },
  { key: 'active_jobcards', label: 'Active Vehicle Jobcards', description: 'Repair queue status and floor load count' },
  { key: 'claims_settlement', label: 'Insurance Claims Settlement Rate', description: 'Approval percentage and surveyor turnaround time' },
  { key: 'gross_turnover', label: 'Gross Monthly Invoiced Revenue', description: 'Total parts and labour billing with GST liability' },
  { key: 'redis_telemetry', label: 'Live Redis Health & Memory', description: 'Key counts, latency, and memory utilization' },
  { key: 'audit_activity', label: 'Real-time System Audit Stream', description: 'Recent admin mutations and security events' },
];

export const PLATFORM_PERMISSIONS: PermissionItem[] = [
  ...DASHBOARD_PAGES.map(p => ({
    code: `nav.${p.key}`,
    name: p.label,
    module: p.category,
    description: p.description,
  })),
  ...RBAC_ACTIONS.map(a => ({
    code: `act.${a.key}`,
    name: a.label,
    module: a.category,
    description: a.description,
  })),
];

export const INITIAL_ROLES: RoleDefinition[] = [
  {
    code: 'SUPER_ADMIN',
    name: 'Super Administrator',
    description: 'Supreme platform authority with unrestricted access across all tenants, workshops, Redis caches, and configurations.',
    isSystem: true,
    userCount: 1,
    permissions: {
      all: true,
      sidebar: DASHBOARD_PAGES.map(p => p.key),
      actions: RBAC_ACTIONS.map(a => a.key),
      widgets: DASHBOARD_WIDGETS.map(w => w.key),
    },
  },
  {
    code: 'ADMIN',
    name: 'Tenant Administrator',
    description: 'Tenant executive with broad operational privileges across assigned workshop networks and billing operations.',
    isSystem: true,
    userCount: 2,
    permissions: {
      all: false,
      sidebar: ['dashboard', 'masters', 'garages', 'invoices', 'jobcards', 'estimates', 'analytics', 'logs'],
      actions: ['create_master', 'update_master', 'manage_garages', 'view_audit_logs', 'create_invoice', 'approve_estimate'],
      widgets: ['total_garages', 'active_jobcards', 'claims_settlement', 'gross_turnover', 'audit_activity'],
    },
  },
  {
    code: 'GARAGE_ADMIN',
    name: 'Garage Administrator (Workshop Owner)',
    description: 'Workshop manager with full authority over local billing, stamp calibration, repair scheduling, and technicians.',
    isSystem: true,
    userCount: 5,
    permissions: {
      all: false,
      sidebar: ['dashboard', 'masters', 'invoices', 'jobcards', 'estimates', 'analytics'],
      actions: ['create_master', 'update_master', 'create_invoice', 'approve_estimate'],
      widgets: ['active_jobcards', 'gross_turnover'],
    },
  },
  {
    code: 'GARAGE_OPERATOR',
    name: 'Garage Operator (Service Advisor)',
    description: 'Floor technician and service advisor handling front-desk vehicle intake, estimate drafting, and customer delivery.',
    isSystem: true,
    userCount: 12,
    permissions: {
      all: false,
      sidebar: ['dashboard', 'invoices', 'jobcards', 'estimates'],
      actions: ['create_invoice'],
      widgets: ['active_jobcards'],
    },
  },
  {
    code: 'AUDITOR',
    name: 'Auditor & Tax Consultant (CA)',
    description: 'Statutory compliance reviewer with read-only access to GST invoices, ledger reports, and audit trails.',
    isSystem: true,
    userCount: 3,
    permissions: {
      all: false,
      sidebar: ['dashboard', 'invoices', 'analytics', 'logs'],
      actions: ['view_audit_logs'],
      widgets: ['gross_turnover', 'audit_activity'],
    },
  },
  {
    code: 'SUPPORT',
    name: 'Technical Support Specialist',
    description: 'Platform helpdesk engineer assisting workshops with stamp calibration, template tuning, and cache inspection.',
    isSystem: true,
    userCount: 3,
    permissions: {
      all: false,
      sidebar: ['dashboard', 'masters', 'garages', 'logs', 'redis', 'notice'],
      actions: ['view_audit_logs', 'manage_redis', 'broadcast_notice'],
      widgets: ['redis_telemetry', 'audit_activity'],
    },
  },
];

export const RBACService = {
  getRoles(): RoleDefinition[] {
    const raw = localStorage.getItem(ROLES_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ROLES_STORAGE_KEY, JSON.stringify(INITIAL_ROLES));
      return INITIAL_ROLES;
    }
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Ensure proper permissions object format
        return parsed.map((r: any) => ({
          ...r,
          permissions: {
            all: Boolean(r.permissions?.all),
            sidebar: Array.isArray(r.permissions?.sidebar) ? r.permissions.sidebar : (r.permissions?.all ? DASHBOARD_PAGES.map(p => p.key) : []),
            actions: Array.isArray(r.permissions?.actions) ? r.permissions.actions : (r.permissions?.all ? RBAC_ACTIONS.map(a => a.key) : []),
            widgets: Array.isArray(r.permissions?.widgets) ? r.permissions.widgets : (r.permissions?.all ? DASHBOARD_WIDGETS.map(w => w.key) : []),
            modules: r.permissions?.modules || {},
          },
        }));
      }
      return INITIAL_ROLES;
    } catch {
      return INITIAL_ROLES;
    }
  },

  saveRoles(roles: RoleDefinition[]) {
    localStorage.setItem(ROLES_STORAGE_KEY, JSON.stringify(roles));
  },

  createRole(role: RoleDefinition): RoleDefinition {
    const roles = this.getRoles();
    roles.push(role);
    this.saveRoles(roles);
    return role;
  },

  updateRole(code: string, updates: Partial<RoleDefinition>): RoleDefinition | null {
    const roles = this.getRoles();
    const idx = roles.findIndex(r => r.code === code);
    if (idx === -1) return null;
    roles[idx] = { ...roles[idx], ...updates };
    this.saveRoles(roles);
    return roles[idx];
  },

  deleteRole(code: string): boolean {
    const roles = this.getRoles();
    const role = roles.find(r => r.code === code);
    if (!role || role.isSystem) return false;
    const filtered = roles.filter(r => r.code !== code);
    this.saveRoles(filtered);
    return true;
  },

  hasPageAccess(roleCode: string, pageKey: string): boolean {
    const role = this.getRoles().find(r => r.code === roleCode);
    if (!role) return false;
    if (role.permissions.all) return true;
    return role.permissions.sidebar?.includes(pageKey) ?? false;
  },

  hasActionAccess(roleCode: string, actionKey: string): boolean {
    const role = this.getRoles().find(r => r.code === roleCode);
    if (!role) return false;
    if (role.permissions.all) return true;
    return role.permissions.actions?.includes(actionKey) ?? false;
  },

  hasWidgetAccess(roleCode: string, widgetKey: string): boolean {
    const role = this.getRoles().find(r => r.code === roleCode);
    if (!role) return false;
    if (role.permissions.all) return true;
    return role.permissions.widgets?.includes(widgetKey) ?? false;
  },
};
