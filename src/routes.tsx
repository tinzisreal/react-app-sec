import {
  createBrowserRouter,
  Navigate,
  type RouteObject,
} from 'react-router-dom';
import { AppLayout } from '@/layout/AppLayout';
import { CompanyScreen } from '@/features/company/CompanyScreen';
import { CompanyFormRoute } from '@/features/company/CompanyFormRoute';
import { DepartmentScreen } from '@/features/department/DepartmentScreen';
import { DepartmentFormRoute } from '@/features/department/DepartmentFormRoute';
import { NotFound } from '@/router/NotFound';
import Report02 from './features/report/report02/Report02';
import Report02Detail from './features/report/report02/Report02Detail';
import Report01 from './features/report/report01/Report01';
import Report01Detail from './features/report/report01/Report01Detail';

const companyDialogChildren: RouteObject[] = [
  {
    path: 'new/dialog',
    element: <CompanyFormRoute mode="create" presentation="dialog" />,
  },
  {
    path: ':id/dialog',
    element: <CompanyFormRoute mode="view" presentation="dialog" />,
  },
  {
    path: ':id/edit/dialog',
    element: <CompanyFormRoute mode="edit" presentation="dialog" />,
  },
];

const departmentDialogChildren: RouteObject[] = [
  {
    path: 'new/dialog',
    element: <DepartmentFormRoute mode="create" presentation="dialog" />,
  },
  {
    path: ':id/dialog',
    element: <DepartmentFormRoute mode="view" presentation="dialog" />,
  },
  {
    path: ':id/edit/dialog',
    element: <DepartmentFormRoute mode="edit" presentation="dialog" />,
  },
];

export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/companies" replace /> },
      {
        path: 'companies',
        element: <CompanyScreen />,
        children: companyDialogChildren,
      },
      {
        path: 'companies/new',
        element: <CompanyFormRoute mode="create" presentation="fullscreen" />,
      },
      {
        path: 'companies/:id',
        element: <CompanyFormRoute mode="view" presentation="fullscreen" />,
      },
      {
        path: 'companies/:id/edit',
        element: <CompanyFormRoute mode="edit" presentation="fullscreen" />,
      },
      {
        path: 'departments',
        element: <DepartmentScreen />,
        children: departmentDialogChildren,
      },
      {
        path: 'departments/new',
        element: <DepartmentFormRoute mode="create" presentation="fullscreen" />,
      },
      {
        path: 'departments/:id',
        element: <DepartmentFormRoute mode="view" presentation="fullscreen" />,
      },
      {
        path: 'departments/:id/edit',
        element: <DepartmentFormRoute mode="edit" presentation="fullscreen" />,
      },
      { path: '*', element: <NotFound /> },
      { path: 'reports/report01', element: <Report01 /> },
      { path: 'reports/report01/detail', element: <Report01Detail /> },
      { path: 'reports/report02', element: <Report02 /> },
      { path: 'reports/report02/detail', element: <Report02Detail /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
