import { PermissionItem, RoleDefinition, RoleType } from '../types';

const ROLES_STORAGE_KEY = 'motoclaimerp_super_roles_v1';

export const PLATFORM_PERMISSIONS: PermissionItem[] = [
  // Invoices Module
  { code: 'invoices.view', name: 'View Invoices', module: 'Invoices', description: 'Access and review GST invoices and supporting annexures' },
  { code: 'invoices.create', name: 'Create Invoices', module: 'Invoices', description: 'Draft, calculate tax, and finalize new customer invoices' },
  { code: 'invoices.edit', name: 'Edit Invoices', module: 'Invoices', description: 'Modify line items, discounts, or customer information' },
  { code: 'invoices.delete', name: 'Cancel / Delete Invoices', module: 'Invoices', description: 'Void or cancel an invoice with mandatory audit note' },
  { code: 'invoices.export', name: 'Export & Print Invoices', module: 'Invoices', description: 'Download 20+ A4 PDF formats or export invoices to Excel' },

  // Job Cards Module
  { code: 'jobcards.view', name: 'View Job Cards', module: 'Job Cards', description: 'Inspect vehicle intake, inventory, and status progression' },
  { code: 'jobcards.create', name: 'Create Job Cards', module: 'Job Cards', description: 'Intake vehicles, record fuel level, odometer, and loss date' },
  { code: 'jobcards.edit', name: 'Update Repair Status', module: 'Job Cards', description: 'Advance milestone stages and upload 4-view damage photos' },
  { code: 'jobcards.delete', name: 'Delete Job Cards', module: 'Job Cards', description: 'Remove mistaken or duplicate intake entries' },

  // Estimates & Claims Module
  { code: 'estimates.view', name: 'View Estimates', module: 'Estimates', description: 'Review preliminary survey estimates and parts schedules' },
  { code: 'estimates.create', name: 'Create Estimates', module: 'Estimates', description: 'Generate surveyor estimates with rule-based depreciation' },
  { code: 'estimates.approve', name: 'Approve & Sanction', module: 'Estimates', description: 'Authorise insurer sanction amounts and customer excess' },

  // Cash Receipts Module
  { code: 'receipts.view', name: 'View Receipts', module: 'Receipts', description: 'Inspect payment vouchers, UPI transactions, and bank credits' },
  { code: 'receipts.create', name: 'Issue Cash Receipts', module: 'Receipts', description: 'Record customer excess payments, deductibles, or cash settlement' },

  // Eminent Multi-Invoice Split Engine Module
  { code: 'supporting.generate', name: 'Run Invoice Split Engine', module: 'Supporting Split', description: 'Split grand total into multi-invoice sequences (EMN/series)' },

  // Garages & Calibration Module
  { code: 'garages.view', name: 'View Garages', module: 'Garages', description: 'Review registered workshop fleet and contact profiles' },
  { code: 'garages.edit_profile', name: 'Edit Garage Info', module: 'Garages', description: 'Update GSTIN, legal name, bank details, and invoice format' },
  { code: 'garages.calibrate_stamps', name: 'Calibrate Digital Stamps', module: 'Garages', description: 'Fine-tune stamp offsets (X/Y), opacity, and rotation angles' },
  { code: 'garages.manage_series', name: 'Configure Number Series', module: 'Garages', description: 'Set statutory prefixes, padding lengths, and fiscal sequences' },

  // Platform Masters Module
  { code: 'masters.view', name: 'View Platform Masters', module: 'Masters', description: 'Access parts, services, makes, models, insurers, and fuels' },
  { code: 'masters.create', name: 'Add Master Records', module: 'Masters', description: 'Create new OEM parts, labour operations, or brand variants' },
  { code: 'masters.edit', name: 'Modify Master Records', module: 'Masters', description: 'Update HSN/SAC codes, GST slabs, base rates, and attributes' },
  { code: 'masters.delete', name: 'Archive / Delete Masters', module: 'Masters', description: 'Deactivate or delete outdated catalog entries' },

  // MIS, Audit & Analytics Module
  { code: 'mis.view_summary', name: 'View MIS Financials', module: 'MIS & Analytics', description: 'Inspect system-wide turnover, GST liabilities, and margins' },
  { code: 'mis.export_financials', name: 'Export GSTR-1 & Audit Logs', module: 'MIS & Analytics', description: 'Download CSV and Excel files for statutory compliance' },
  { code: 'mis.audit_logs', name: 'View Security Audit Trails', module: 'MIS & Analytics', description: 'Track user logins, permission changes, and record updates' },

  // Admin & User RBAC Module
  { code: 'admins.view', name: 'View Admin Accounts', module: 'RBAC', description: 'List staff users, role assignments, and garage scopes' },
  { code: 'admins.manage_roles', name: 'Manage Roles & Permissions', module: 'RBAC', description: 'Create and calibrate custom roles and privilege matrix' },
  { code: 'admins.create_admins', name: 'Provision Staff Accounts', module: 'RBAC', description: 'Onboard new administrators, operators, or auditors' },
  { code: 'admins.reset_password', name: 'Reset User Passwords', module: 'RBAC', description: 'Trigger password recovery or issue temporary access tokens' },
];

export const INITIAL_ROLES: RoleDefinition[] = [
  {
    code: 'SUPER_ADMIN',
    name: 'Super Administrator',
    description: 'Supreme platform authority with unrestricted access across all tenants, workshops, and configurations.',
    isSystem: true,
    userCount: 1,
    permissions: PLATFORM_PERMISSIONS.reduce((acc, p) => ({ ...acc, [p.code]: true }), {}),
  },
  {
    code: 'ADMIN',
    name: 'Tenant Administrator',
    description: 'Tenant executive with broad management privileges across assigned workshop networks.',
    isSystem: true,
    userCount: 2,
    permissions: PLATFORM_PERMISSIONS.reduce((acc, p) => ({ ...acc, [p.code]: true }), {}),
  },
  {
    code: 'GARAGE_ADMIN',
    name: 'Garage Administrator (Workshop Owner)',
    description: 'Workshop manager with full authority over operational billing, stamp calibration, and local operators.',
    isSystem: true,
    userCount: 5,
    permissions: {
      'invoices.view': true, 'invoices.create': true, 'invoices.edit': true, 'invoices.delete': true, 'invoices.export': true,
      'jobcards.view': true, 'jobcards.create': true, 'jobcards.edit': true, 'jobcards.delete': true,
      'estimates.view': true, 'estimates.create': true, 'estimates.approve': true,
      'receipts.view': true, 'receipts.create': true,
      'supporting.generate': true,
      'garages.view': true, 'garages.edit_profile': true, 'garages.calibrate_stamps': true, 'garages.manage_series': true,
      'masters.view': true, 'masters.create': true, 'masters.edit': true,
      'mis.view_summary': true, 'mis.export_financials': true,
      'admins.view': true, 'admins.create_admins': true,
    },
  },
  {
    code: 'GARAGE_OPERATOR',
    name: 'Garage Operator (Service Advisor)',
    description: 'Floor technician and service advisor handling front-desk vehicle intake, estimate drafting, and billing.',
    isSystem: true,
    userCount: 12,
    permissions: {
      'invoices.view': true, 'invoices.create': true, 'invoices.edit': true, 'invoices.export': true,
      'jobcards.view': true, 'jobcards.create': true, 'jobcards.edit': true,
      'estimates.view': true, 'estimates.create': true,
      'receipts.view': true, 'receipts.create': true,
      'garages.view': true,
      'masters.view': true,
    },
  },
  {
    code: 'AUDITOR',
    name: 'Auditor & Tax Consultant (CA)',
    description: 'Statutory compliance reviewer with read-only access to GST invoices, ledger reports, and audit trails.',
    isSystem: true,
    userCount: 3,
    permissions: {
      'invoices.view': true, 'invoices.export': true,
      'jobcards.view': true,
      'estimates.view': true,
      'receipts.view': true,
      'garages.view': true,
      'masters.view': true,
      'mis.view_summary': true, 'mis.export_financials': true, 'mis.audit_logs': true,
    },
  },
  {
    code: 'SALES_ADMIN',
    name: 'Sales Administrator / Reseller',
    description: 'Channel partner focused on workshop onboarding, franchise growth, and tier licensing.',
    isSystem: true,
    userCount: 4,
    permissions: {
      'garages.view': true,
      'mis.view_summary': true,
      'admins.view': true,
    },
  },
  {
    code: 'SUPPORT',
    name: 'Technical Support Specialist',
    description: 'Platform helpdesk engineer assisting workshops with stamp calibration, template tuning, and printer drivers.',
    isSystem: true,
    userCount: 3,
    permissions: {
      'invoices.view': true, 'invoices.export': true,
      'garages.view': true, 'garages.calibrate_stamps': true,
      'masters.view': true,
      'mis.audit_logs': true,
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
      return JSON.parse(raw);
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

  hasPermission(roleCode: string, permissionCode: string): boolean {
    const roles = this.getRoles();
    const role = roles.find(r => r.code === roleCode);
    if (!role) return false;
    if (role.code === 'SUPER_ADMIN') return true;
    return !!role.permissions[permissionCode];
  },
};
