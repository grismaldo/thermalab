import { Field, FieldLabel } from '@ui-sdk/react/field';
import { Input } from '@ui-sdk/react/input';

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function TextField({ label, value, onChange }: TextFieldProps) {
  return (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      <Input value={value} onValueChange={onChange} />
    </Field>
  );
}
