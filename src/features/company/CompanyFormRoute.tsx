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
import { companyApi } from '@/api/company.api';
import {
  appendCompanyToList,
  getCompanyByIdKey,
  replaceCompanyInList,
} from './company.cache';
import {
  CompanyFormHost,
  type CompanyFormValues,
} from './CompanyFormHost';
import type { Company } from '@/model/company.types';

type Props = {
  mode: FormMode;
  presentation: FormPresentation;
};

export function CompanyFormRoute({ mode, presentation }: Props) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient();

  const closeForm = () => navigate(withSearch('/companies', location.search));

  const goToEdit = () => {
    if (!id) return;
    const suffix = presentation === 'dialog' ? '/dialog' : '';
    navigate(withSearch(`/companies/${id}/edit${suffix}`, location.search));
  };

  const itemQuery = useQuery({
    queryKey: id ? getCompanyByIdKey(id) : ['companies', 'byId', '__none__'],
    queryFn: () => companyApi.getById(id!),
    enabled: mode !== 'create' && !!id,
  });

  const createMutation = useMutation({
    mutationFn: (values: CompanyFormValues) => companyApi.create(values),
    onSuccess: (created) => {
      appendCompanyToList(queryClient, searchParams, created);
      closeForm();
    },
  });

  const updateMutation = useMutation({
    mutationFn: (args: { id: string; values: CompanyFormValues }) =>
      companyApi.update(args.id, args.values),
    onSuccess: (updated) => {
      replaceCompanyInList(queryClient, searchParams, updated);
      closeForm();
    },
  });

  const handleSubmit = async (values: CompanyFormValues) => {
    if (mode === 'create') {
      await createMutation.mutateAsync(values);
    } else if (mode === 'edit' && id) {
      await updateMutation.mutateAsync({ id, values });
    }
  };

  // Loading / error states for fetch-by-id (view + edit)
  if (mode !== 'create' && id) {
    if (itemQuery.isLoading) {
      return (
        <FormShell
          open
          presentation={presentation}
          title={mode === 'view' ? 'Company details' : 'Edit company'}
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
            Company {id} could not be loaded.
          </div>
        </FormShell>
      );
    }
  }

  const item: Company | null = mode === 'create' ? null : itemQuery.data ?? null;

  const state: EntityFormState<Company> = {
    open: true,
    mode,
    presentation,
    item,
  };

  return (
    <CompanyFormHost
      state={state}
      onClose={closeForm}
      onEdit={mode === 'view' ? goToEdit : undefined}
      onSubmit={handleSubmit}
      submitting={createMutation.isPending || updateMutation.isPending}
    />
  );
}
