export type CompanyStatus = 'ACTIVE' | 'INACTIVE';

export type Company = {
  id: string;
  code: string;
  name: string;
  taxCode?: string;
  status: CompanyStatus;
};
