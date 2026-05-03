import type { PageRequest, PageResponse } from '@/shared/table/table.types';
import { buildSearchParams, httpDelete, httpGet, httpJson } from '@/shared/api/http';
import type { Department } from '@/model/department.types';

const BASE = '/api/departments';

export const departmentApi = {
  search(params: PageRequest): Promise<PageResponse<Department>> {
    return httpGet<PageResponse<Department>>(`${BASE}?${buildSearchParams(params)}`);
  },

  getById(id: string): Promise<Department> {
    return httpGet<Department>(`${BASE}/${encodeURIComponent(id)}`);
  },

  create(body: Partial<Department>): Promise<Department> {
    return httpJson<Department>(BASE, 'POST', body);
  },

  update(id: string, body: Partial<Department>): Promise<Department> {
    return httpJson<Department>(`${BASE}/${encodeURIComponent(id)}`, 'PUT', body);
  },

  delete(id: string): Promise<void> {
    return httpDelete(`${BASE}/${encodeURIComponent(id)}`);
  },
};
