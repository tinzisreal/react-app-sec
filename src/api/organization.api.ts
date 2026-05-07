import type { PageRequest, PageResponse } from '@/shared/table/table.types';
import { jhipsterSearch, jhipsterGet, jhipsterPost, jhipsterPut, jhipsterDelete } from '@/shared/api/jhipster';
import type { Organization } from '@/model/organization.types';

const BASE = '/api/organizations';

export const organizationApi = {
  search(params: PageRequest): Promise<PageResponse<Organization>> {
    return jhipsterSearch<Organization>(BASE, params);
  },

  getById(id: string | number): Promise<Organization> {
    return jhipsterGet<Organization>(`${BASE}/${id}`);
  },

  create(body: Partial<Organization>): Promise<Organization> {
    return jhipsterPost<Organization>(BASE, body);
  },

  update(id: string | number, body: Partial<Organization>): Promise<Organization> {
    return jhipsterPut<Organization>(`${BASE}/${id}`, { ...body, id });
  },

  delete(id: string | number): Promise<void> {
    return jhipsterDelete(`${BASE}/${id}`);
  },
};
