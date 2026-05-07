import { jhipsterGet, jhipsterPost, jhipsterPut, jhipsterDelete } from '@/shared/api/jhipster';
import type {
  SecRole, SecPermission, SecMenuDefinition,
  SecMenuPermissionAdmin, SyncResult, SyncNode, SecCatalogEntry,
} from '@/model/security.types';

const ROLES_BASE = '/api/admin/sec/roles';
const PERMISSIONS_BASE = '/api/admin/sec/permissions';
const MENU_DEFS_BASE = '/api/admin/sec/menu-definitions';
const MENU_PERMS_BASE = '/api/admin/sec/menu-permissions';

export const secRoleApi = {
  list(): Promise<SecRole[]> {
    return jhipsterGet<SecRole[]>(ROLES_BASE);
  },
  getByName(name: string): Promise<SecRole> {
    return jhipsterGet<SecRole>(`${ROLES_BASE}/${encodeURIComponent(name)}`);
  },
  create(role: SecRole): Promise<SecRole> {
    return jhipsterPost<SecRole>(ROLES_BASE, role);
  },
  update(role: SecRole): Promise<SecRole> {
    return jhipsterPut<SecRole>(`${ROLES_BASE}/${encodeURIComponent(role.name)}`, role);
  },
  delete(name: string): Promise<void> {
    return jhipsterDelete(`${ROLES_BASE}/${encodeURIComponent(name)}`);
  },
};

export const secPermissionApi = {
  listByRole(authorityName: string): Promise<SecPermission[]> {
    return jhipsterGet<SecPermission[]>(
      `${PERMISSIONS_BASE}?authorityName=${encodeURIComponent(authorityName)}`,
    );
  },
  create(permission: SecPermission): Promise<SecPermission> {
    return jhipsterPost<SecPermission>(PERMISSIONS_BASE, permission);
  },
  delete(id: number): Promise<void> {
    return jhipsterDelete(`${PERMISSIONS_BASE}/${id}`);
  },
};

export const secMenuDefinitionApi = {
  list(appName = 'jhipster-security-platform'): Promise<SecMenuDefinition[]> {
    return jhipsterGet<SecMenuDefinition[]>(`${MENU_DEFS_BASE}?appName=${encodeURIComponent(appName)}`);
  },
  listAll(): Promise<SecMenuDefinition[]> {
    return jhipsterGet<SecMenuDefinition[]>(MENU_DEFS_BASE);
  },
  getById(id: number): Promise<SecMenuDefinition> {
    return jhipsterGet<SecMenuDefinition>(`${MENU_DEFS_BASE}/${id}`);
  },
  create(def: SecMenuDefinition): Promise<SecMenuDefinition> {
    return jhipsterPost<SecMenuDefinition>(MENU_DEFS_BASE, def);
  },
  update(id: number, def: SecMenuDefinition): Promise<SecMenuDefinition> {
    return jhipsterPut<SecMenuDefinition>(`${MENU_DEFS_BASE}/${id}`, def);
  },
  delete(id: number): Promise<void> {
    return jhipsterDelete(`${MENU_DEFS_BASE}/${id}`);
  },
  sync(nodes: SyncNode[]): Promise<SyncResult> {
    return jhipsterPost<SyncResult>(`${MENU_DEFS_BASE}/sync`, nodes);
  },
};

export const secMenuPermissionApi = {
  listByRole(role: string, appName?: string): Promise<SecMenuPermissionAdmin[]> {
    const params = new URLSearchParams({ role });
    if (appName) params.set('appName', appName);
    return jhipsterGet<SecMenuPermissionAdmin[]>(`${MENU_PERMS_BASE}?${params}`);
  },
  create(perm: SecMenuPermissionAdmin): Promise<SecMenuPermissionAdmin> {
    return jhipsterPost<SecMenuPermissionAdmin>(MENU_PERMS_BASE, perm);
  },
  delete(id: number): Promise<void> {
    return jhipsterDelete(`${MENU_PERMS_BASE}/${id}`);
  },
};

export const secCatalogApi = {
  list(): Promise<SecCatalogEntry[]> {
    return jhipsterGet<SecCatalogEntry[]>('/api/admin/sec/catalog');
  },
};
