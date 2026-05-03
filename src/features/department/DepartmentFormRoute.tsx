import {
  useNavigate,
  useLocation,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type {
  EntityFormState,
  FormMode,
  FormPresentation,
} from '@/shared/types/form.types';
import { FormShell } from '@/shared/form/FormShell';
import { withSearch } from '@/shared/router/withSearch';
import { departmentApi } from '@/api/department.api';
import {
  appendDepartmentToList,
  getDepartmentByIdKey,
  readCompanyIdFilter,
  removeDepartmentFromList,
  replaceDepartmentInList,
} from './department.cache';
import {
  DepartmentFormHost,
  type DepartmentFormValues,
} from './DepartmentFormHost';
import type { Department } from '@/model/department.types';

type Props = {
  mode: FormMode;
  presentation: FormPresentation;
};

export function DepartmentFormRoute({ mode, presentation }: Props) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient();

  const closeForm = () =>
    navigate(withSearch('/departments', location.search));

  const goToEdit = () => {
    if (!id) return;
    const suffix = presentation === 'dialog' ? '/dialog' : '';
    navigate(withSearch(`/departments/${id}/edit${suffix}`, location.search));
  };

  const filterCompanyId = readCompanyIdFilter(searchParams);

  const itemQuery = useQuery({
    queryKey: id ? getDepartmentByIdKey(id) : ['departments', 'byId', '__none__'],
    queryFn: () => departmentApi.getById(id!),
    enabled: mode !== 'create' && !!id,
  });

  const createMutation = useMutation({
    mutationFn: (values: DepartmentFormValues) => departmentApi.create(values),
    onSuccess: (created) => {
      if (!filterCompanyId || created.companyId === filterCompanyId) {
        appendDepartmentToList(queryClient, searchParams, created);
      }
      closeForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: (args: { id: string; values: DepartmentFormValues }) =>
      departmentApi.update(args.id, args.values),
    onSuccess: (updated) => {
      if (filterCompanyId && updated.companyId !== filterCompanyId) {
        removeDepartmentFromList(queryClient, searchParams, updated.id);
        // Still cache the byId entry so any open detail view stays accurate.
        queryClient.setQueryData(getDepartmentByIdKey(updated.id), updated);
      } else {
        replaceDepartmentInList(queryClient, searchParams, updated);
      }
      closeForm();
    },
  });

  const handleSubmit = async (values: DepartmentFormValues) => {
    if (mode === 'create') {
      await createMutation.mutateAsync(values);
    } else if (mode === 'edit' && id) {
      await updateMutation.mutateAsync({ id, values });
    }
  };

  if (mode !== 'create' && id) {
    if (itemQuery.isLoading) {
      return (
        <FormShell
          open
          presentation={presentation}
          title={mode === 'view' ? 'Department details' : 'Edit department'}
          onClose={closeForm}
        >
          <div className="py-6 text-center text-sm text-slate-500">
            Loading…
          </div>
        </FormShell>
      );
    }

    if (itemQuery.isError || !itemQuery.data) {
      return (
        <FormShell
          open
          presentation={presentation}
          title="Not found"
          onClose={closeForm}
        >
          <div className="py-6 text-center text-sm text-red-600">
            Department {id} could not be loaded.
          </div>
        </FormShell>
      );
    }
  }

  const item: Department | null =
    mode === 'create' ? null : itemQuery.data ?? null;

  const state: EntityFormState<Department> = {
    open: true,
    mode,
    presentation,
    item,
  };

  return (
    <DepartmentFormHost
      state={state}
      defaultCompanyId={filterCompanyId}
      onClose={closeForm}
      onEdit={mode === 'view' ? goToEdit : undefined}
      onSubmit={handleSubmit}
      submitting={createMutation.isPending || updateMutation.isPending}
    />
  );
}
