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
import type { Company } from '@/model/company.types';
import { getStatusLabel } from '@/shared/statusLabels';

export type CompanyFormValues = {
  code: string;
  name: string;
  taxCode?: string;
  status: 'ACTIVE' | 'INACTIVE';
};

export type CompanyEditMode = 'create' | 'edit';

type Props = {
  mode: CompanyEditMode;
  item: Company | null;
  onSubmit: (values: CompanyFormValues) => void | Promise<void>;
  onCancel: () => void;
  submitting?: boolean;
};

function defaultsFor(
  mode: CompanyEditMode,
  item: Company | null,
): CompanyFormValues {
  if (mode === 'edit' && item) {
    return {
      code: item.code,
      name: item.name,
      taxCode: item.taxCode ?? '',
      status: item.status,
    };
  }
  return { code: '', name: '', taxCode: '', status: 'ACTIVE' };
}

export function CompanyEditForm({
  mode,
  item,
  onSubmit,
  onCancel,
  submitting,
}: Props) {
  const codeLocked = mode === 'edit';

  const form = useForm({
    defaultValues: defaultsFor(mode, item),
    onSubmit: async ({ value }) => {
      await onSubmit({
        ...value,
        taxCode: value.taxCode?.trim() || undefined,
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
          name="taxCode"
          children={(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Tax code</FieldLabel>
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
                    field.handleChange(v as CompanyFormValues['status'])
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
