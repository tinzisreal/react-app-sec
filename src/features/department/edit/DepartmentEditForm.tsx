import { useForm } from '@tanstack/react-form';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Department } from '@/model/department.types';
import { getStatusLabel } from '@/shared/statusLabels';

export type DepartmentFormValues = {
  companyId: string;
  companyName: string;
  code: string;
  name: string;
  managerName?: string;
  status: 'ACTIVE' | 'INACTIVE';
};

export type DepartmentEditMode = 'create' | 'edit';

type Props = {
  mode: DepartmentEditMode;
  item: Department | null;
  defaultCompanyId?: string;
  onSubmit: (values: DepartmentFormValues) => void | Promise<void>;
  onCancel: () => void;
  submitting?: boolean;
};

function defaultsFor(
  mode: DepartmentEditMode,
  item: Department | null,
  defaultCompanyId?: string,
): DepartmentFormValues {
  if (mode === 'edit' && item) {
    return {
      companyId: item.companyId,
      companyName: item.companyName,
      code: item.code,
      name: item.name,
      managerName: item.managerName ?? '',
      status: item.status,
    };
  }
  return {
    companyId: defaultCompanyId ?? '',
    companyName: '',
    code: '',
    name: '',
    managerName: '',
    status: 'ACTIVE',
  };
}

export function DepartmentEditForm({
  mode,
  item,
  defaultCompanyId,
  onSubmit,
  onCancel,
  submitting,
}: Props) {
  const codeLocked = mode === 'edit';

  const form = useForm({
    defaultValues: defaultsFor(mode, item, defaultCompanyId),
    onSubmit: async ({ value }) => {
      await onSubmit({
        ...value,
        managerName: value.managerName?.trim() || undefined,
      });
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
    >
      <FieldGroup className="gap-6">
        <form.Field
          name="companyId"
          validators={{
            onChange: ({ value }) =>
              value.trim() ? undefined : 'Company ID is required',
          }}
          children={(field) => {
            const err = fieldError(field.state.meta.errors);
            return (
              <Field data-invalid={err ? 'true' : undefined}>
                <FieldLabel htmlFor={field.name}>
                  Company ID <span className="text-destructive">*</span>
                </FieldLabel>
                <FieldContent>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={err ? true : undefined}
                  />
                  {mode === 'create' && defaultCompanyId && (
                    <FieldDescription>Pre-filled from current filter.</FieldDescription>
                  )}
                </FieldContent>
                {err ? <FieldError>{err}</FieldError> : null}
              </Field>
            );
          }}
        />

        <form.Field
          name="companyName"
          children={(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Company name</FieldLabel>
              <FieldContent>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </FieldContent>
            </Field>
          )}
        />

        <form.Field
          name="code"
          validators={{
            onChange: ({ value }) =>
              value.trim() ? undefined : 'Code is required',
          }}
          children={(field) => {
            const err = fieldError(field.state.meta.errors);
            return (
              <Field data-invalid={err ? 'true' : undefined}>
                <FieldLabel htmlFor={field.name}>
                  Code <span className="text-destructive">*</span>
                </FieldLabel>
                <FieldContent>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    disabled={codeLocked}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={err ? true : undefined}
                  />
                  {codeLocked && (
                    <FieldDescription>Code is locked while editing.</FieldDescription>
                  )}
                </FieldContent>
                {err ? <FieldError>{err}</FieldError> : null}
              </Field>
            );
          }}
        />

        <form.Field
          name="name"
          validators={{
            onChange: ({ value }) =>
              value.trim() ? undefined : 'Name is required',
          }}
          children={(field) => {
            const err = fieldError(field.state.meta.errors);
            return (
              <Field data-invalid={err ? 'true' : undefined}>
                <FieldLabel htmlFor={field.name}>
                  Name <span className="text-destructive">*</span>
                </FieldLabel>
                <FieldContent>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={err ? true : undefined}
                  />
                </FieldContent>
                {err ? <FieldError>{err}</FieldError> : null}
              </Field>
            );
          }}
        />

        <form.Field
          name="managerName"
          children={(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Manager</FieldLabel>
              <FieldContent>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value ?? ''}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </FieldContent>
            </Field>
          )}
        />

        <form.Field
          name="status"
          children={(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Trạng thái / Status</FieldLabel>
              <FieldContent>
                <Select
                  value={field.state.value}
                  onValueChange={(v) =>
                    field.handleChange(v as DepartmentFormValues['status'])
                  }
                >
                  <SelectTrigger
                    id={field.name}
                    className="w-full max-w-md"
                    onBlur={field.handleBlur}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIVE">
                      {getStatusLabel('ACTIVE')}
                    </SelectItem>
                    <SelectItem value="INACTIVE">
                      {getStatusLabel('INACTIVE')}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </FieldContent>
            </Field>
          )}
        />
      </FieldGroup>

      <div className="mt-6 flex items-center justify-end gap-2 border-t border-border pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Saving…' : mode === 'create' ? 'Create' : 'Save'}
        </Button>
      </div>
    </form>
  );
}

function fieldError(errors: unknown[] | undefined): string | undefined {
  if (!errors || errors.length === 0) return undefined;
  const first = errors[0];
  return typeof first === 'string' ? first : undefined;
}
