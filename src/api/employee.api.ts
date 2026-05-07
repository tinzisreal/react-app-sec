import type { PageRequest, PageResponse } from '@/shared/table/table.types';
import { jhipsterSearch, jhipsterGet, jhipsterPost, jhipsterPut, jhipsterDelete } from '@/shared/api/jhipster';
import type { Employee } from '@/model/employee.types';

const BASE = '/api/employees';

export const employeeApi = {
  search(params: PageRequest): Promise<PageResponse<Employee>> {
    return jhipsterSearch<Employee>(BASE, params);
  },

  getById(id: string | number): Promise<Employee> {
    return jhipsterGet<Employee>(`${BASE}/${id}`);
  },

  create(body: Partial<Employee>): Promise<Employee> {
    return jhipsterPost<Employee>(BASE, body);
  },

  update(id: string | number, body: Partial<Employee>): Promise<Employee> {
    return jhipsterPut<Employee>(`${BASE}/${id}`, { ...body, id });
  },

  delete(id: string | number): Promise<void> {
    return jhipsterDelete(`${BASE}/${id}`);
  },
};
