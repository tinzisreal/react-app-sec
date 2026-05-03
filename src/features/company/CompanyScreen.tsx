import { Outlet } from 'react-router-dom';
import { CompanyTable } from './list/CompanyTable';

export function CompanyScreen() {
  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">
          Company Management
        </h1>
        <p className="text-sm text-slate-500">
          DataCollection + AppTable + TanStack Form. Table state lives in the
          URL (page, size, sort, filter, keyword); forms are routes
          (<code>/new</code>, <code>/:id</code>, <code>/:id/edit</code> for
          fullscreen by default; add <code>/dialog</code> for overlay mode).
          The list never unmounts while a form is open.
        </p>
      </header>

      <CompanyTable />

      {/* Form overlays render here from nested routes. */}
      <Outlet />
    </section>
  );
}
