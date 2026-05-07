import type { PageRequest, PageResponse } from '@/shared/table/table.types';
import { jhipsterSearch, jhipsterGet, jhipsterPost, jhipsterPut, jhipsterDelete } from '@/shared/api/jhipster';
import type { AdminUser } from '@/model/user.types';

const BASE = '/api/admin/users';

export const userManagementApi = {
  search(params: PageRequest): Promise<PageResponse<AdminUser>> {
    return jhipsterSearch<AdminUser>(BASE, params);
  },

  getByLogin(login: string): Promise<AdminUser> {
    return jhipsterGet<AdminUser>(`${BASE}/${encodeURIComponent(login)}`);
  },

  create(body: Partial<AdminUser>): Promise<AdminUser> {
    return jhipsterPost<AdminUser>(BASE, body);
  },

  update(body: Partial<AdminUser>): Promise<AdminUser> {
    return jhipsterPut<AdminUser>(BASE, body);
  },

  delete(login: string): Promise<void> {
    return jhipsterDelete(`${BASE}/${encodeURIComponent(login)}`);
  },

  getAuthorities(): Promise<string[]> {
    return jhipsterGet<string[]>('/api/authorities');
  },
};
