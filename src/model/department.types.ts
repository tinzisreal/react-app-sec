export type DepartmentStatus = 'ACTIVE' | 'INACTIVE';

export type Department = {
  id: string;
  companyId: string;
  companyName: string;
  code: string;
  name: string;
  managerName?: string;
  status: DepartmentStatus;
};
