import type { PageRequest, PageResponse } from '@/shared/table/table.types';
import { buildSearchParams, httpDelete, httpGet, httpJson } from '@/shared/api/http';
import type { Company } from '@/model/company.types';

const BASE = '/api/companies';

export const companyApi = {
  search(params: PageRequest): Promise<PageResponse<Company>> {
    return httpGet<PageResponse<Company>>(`${BASE}?${buildSearchParams(params)}`);
  },

  getById(id: string): Promise<Company> {
    return httpGet<Company>(`${BASE}/${encodeURIComponent(id)}`);
  },

  create(body: Partial<Company>): Promise<Company> {
    return httpJson<Company>(BASE, 'POST', body);
  },

  update(id: string, body: Partial<Company>): Promise<Company> {
    return httpJson<Company>(`${BASE}/${encodeURIComponent(id)}`, 'PUT', body);
  },

  delete(id: string): Promise<void> {
    return httpDelete(`${BASE}/${encodeURIComponent(id)}`);
  },
};
