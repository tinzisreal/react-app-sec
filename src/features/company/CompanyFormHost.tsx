import { FormShell } from '@/shared/form/FormShell';
import type { EntityFormState } from '@/shared/types/form.types';
import type { Company } from '@/model/company.types';
import {
  CompanyEditForm,
  type CompanyFormValues,
} from './edit/CompanyEditForm';
import { CompanyDetailView } from './detail/CompanyDetailView';

export type { CompanyFormValues };

export type CompanyFormHostProps = {
  state: EntityFormState<Company>;
  onClose: () => void;
  onEdit?: () => void;
  onSubmit: (values: CompanyFormValues) => void | Promise<void>;
  submitting?: boolean;
};

const TITLES: Record<EntityFormState<Company>['mode'], string> = {
  create: 'Create company',
  edit: 'Edit company',
  view: 'Company details',
};

export function CompanyFormHost({
  state,
  onClose,
  onEdit,
  onSubmit,
  submitting,
}: CompanyFormHostProps) {
  const subtitle =
    state.mode !== 'create' && state.item
      ? `${state.item.code} · ${state.item.name}`
      : undefined;

  return (
    <FormShell
      open={state.open}
      presentation={state.presentation}
      title={TITLES[state.mode]}
      subtitle={subtitle}
      onClose={onClose}
    >
      {state.mode === 'view' && state.item ? (
        <CompanyDetailView
          key={`view:${state.item.id}:${state.presentation}`}
          item={state.item}
          onClose={onClose}
          onEdit={onEdit}
        />
      ) : (
        <CompanyEditForm
          key={`${state.mode}:${state.item?.id ?? 'new'}:${state.presentation}`}
          mode={state.mode === 'edit' ? 'edit' : 'create'}
          item={state.item}
          onSubmit={onSubmit}
          onCancel={onClose}
          submitting={submitting}
        />
      )}
    </FormShell>
  );
}
