import { AdminUser, RoleType } from '../types';

const ADMINS_STORAGE_KEY = 'motoclaimerp_super_admins_v1';

export const INITIAL_ADMIN_USERS: AdminUser[] = [
  {
    id: 'd0000000-0000-0000-0000-000000000001',
    tenantId: 'a0000000-0000-0000-0000-000000000001',
    username: 'admin',
    email: 'admin@motoclaimerp.com',
    fullName: 'Faizal Saleem',
    phone: '+91 99999 88888',
    role: 'SUPER_ADMIN',
    status: 'ACTIVE',
    assignedGarages: ['*'],
    permissions: {},
    lastLogin: '2026-11-29T13:02:44Z',
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'd0000000-0000-0000-0000-000000000002',
    tenantId: 'a0000000-0000-0000-0000-000000000001',
    username: 'vikram_brotech',
    email: 'admin@brotechauto.com',
    fullName: 'Vikram Malhotra',
    phone: '+91 98111 22334',
    role: 'GARAGE_ADMIN',
    status: 'ACTIVE',
    assignedGarages: ['b0000000-0000-0000-0000-000000000001'],
    permissions: {},
    lastLogin: '2026-11-28T16:45:00Z',
    createdAt: '2026-01-15T11:30:00Z',
  },
  {
    id: 'd0000000-0000-0000-0000-000000000003',
    tenantId: 'a0000000-0000-0000-0000-000000000001',
    username: 'sunil_advisor',
    email: 'ops@brotechauto.com',
    fullName: 'Sunil Verma',
    phone: '+91 98765 43210',
    role: 'GARAGE_OPERATOR',
    status: 'ACTIVE',
    assignedGarages: ['b0000000-0000-0000-0000-000000000001'],
    permissions: {},
    lastLogin: '2026-11-29T10:15:00Z',
    createdAt: '2026-02-01T09:00:00Z',
  },
  {
    id: 'd0000000-0000-0000-0000-000000000004',
    tenantId: 'a0000000-0000-0000-0000-000000000001',
    username: 'vipul_ca',
    email: 'auditor@claimsllp.com',
    fullName: 'Vipul Singhal (FCA)',
    phone: '+91 98222 33445',
    role: 'AUDITOR',
    status: 'ACTIVE',
    assignedGarages: ['*'],
    permissions: {},
    lastLogin: '2026-11-27T18:30:00Z',
    createdAt: '2026-01-20T14:00:00Z',
  },
  {
    id: 'd0000000-0000-0000-0000-000000000005',
    tenantId: 'a0000000-0000-0000-0000-000000000001',
    username: 'rajesh_mgr',
    email: 'admin@claimsllp.com',
    fullName: 'Rajesh Khanna',
    phone: '+91 98333 44556',
    role: 'ADMIN',
    status: 'ACTIVE',
    assignedGarages: ['*'],
    permissions: {},
    lastLogin: '2026-11-29T08:20:00Z',
    createdAt: '2026-01-10T12:00:00Z',
  },
  {
    id: 'd0000000-0000-0000-0000-000000000006',
    tenantId: 'a0000000-0000-0000-0000-000000000001',
    username: 'rohit_sales',
    email: 'sales@motoclaimerp.com',
    fullName: 'Rohit Deshmukh',
    phone: '+91 98444 55667',
    role: 'SALES_ADMIN',
    status: 'ACTIVE',
    assignedGarages: ['*'],
    permissions: {},
    lastLogin: '2026-11-26T14:10:00Z',
    createdAt: '2026-03-01T10:00:00Z',
  },
  {
    id: 'd0000000-0000-0000-0000-000000000007',
    tenantId: 'a0000000-0000-0000-0000-000000000001',
    username: 'amit_support',
    email: 'support@motoclaimerp.com',
    fullName: 'Amit Saxena',
    phone: '+91 98555 66778',
    role: 'SUPPORT',
    status: 'ACTIVE',
    assignedGarages: ['*'],
    permissions: {},
    lastLogin: '2026-11-29T11:40:00Z',
    createdAt: '2026-03-15T15:30:00Z',
  },
];

export const AdminUserService = {
  getAll(): AdminUser[] {
    const raw = localStorage.getItem(ADMINS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ADMINS_STORAGE_KEY, JSON.stringify(INITIAL_ADMIN_USERS));
      return INITIAL_ADMIN_USERS;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return INITIAL_ADMIN_USERS;
    }
  },

  saveAll(users: AdminUser[]) {
    localStorage.setItem(ADMINS_STORAGE_KEY, JSON.stringify(users));
  },

  create(user: Omit<AdminUser, 'id' | 'createdAt'>): AdminUser {
    const users = this.getAll();
    const newUser: AdminUser = {
      ...user,
      id: 'd-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      createdAt: new Date().toISOString(),
    };
    users.unshift(newUser);
    this.saveAll(users);
    return newUser;
  },

  update(id: string, updates: Partial<AdminUser>): AdminUser | null {
    const users = this.getAll();
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return null;
    users[idx] = { ...users[idx], ...updates };
    this.saveAll(users);
    return users[idx];
  },

  toggleStatus(id: string): 'ACTIVE' | 'INACTIVE' | null {
    const users = this.getAll();
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return null;
    const nextStatus = users[idx].status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    users[idx].status = nextStatus;
    this.saveAll(users);
    return nextStatus;
  },

  delete(id: string): boolean {
    const users = this.getAll();
    const user = users.find(u => u.id === id);
    if (!user || user.role === 'SUPER_ADMIN') return false; // Prevent deleting root super admin
    const filtered = users.filter(u => u.id !== id);
    this.saveAll(filtered);
    return true;
  },

  getRoleCounts(): Record<RoleType, number> {
    const users = this.getAll();
    const counts: any = {
      SUPER_ADMIN: 0,
      ADMIN: 0,
      SALES_ADMIN: 0,
      SUPPORT: 0,
      RESELLER: 0,
      GARAGE_ADMIN: 0,
      GARAGE_OPERATOR: 0,
      AUDITOR: 0,
      CUSTOM: 0,
    };
    users.forEach(u => {
      counts[u.role] = (counts[u.role] || 0) + 1;
    });
    return counts;
  },
};
