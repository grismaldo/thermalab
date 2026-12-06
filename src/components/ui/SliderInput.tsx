import { CircleHelp } from 'lucide-react';
import { Field, FieldDescription, FieldError, FieldLabel } from '@ui-sdk/react/field';
import {
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
} from '@ui-sdk/react/number-input';
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from '@ui-sdk/react/slider';
import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip';

interface SliderInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
  error?: string | null;
  hint?: string;
  tooltip?: string;
}

const asNumber = (value: number | number[] | null): number | null => {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (Array.isArray(value) && typeof value[0] === 'number' && Number.isFinite(value[0])) return value[0];
  return null;
};

export function SliderInput({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  error,
  hint,
  tooltip,
}: SliderInputProps) {
  const safe = Number.isFinite(value) ? value : min;
  const apply = (next: number | number[] | null) => {
    const parsed = asNumber(next);
    if (parsed !== null) onChange(parsed);
  };

  return (
    <div className="grid gap-2">
      <Field invalid={Boolean(error)}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-1">
            <FieldLabel>{label}</FieldLabel>
            {tooltip ? (
              <Tooltip>
                <TooltipTrigger aria-label={`Ayuda sobre ${label}`} className="size-8 min-h-8 px-0">
                  <CircleHelp size={15} aria-hidden="true" />
                </TooltipTrigger>
                <TooltipContent>{tooltip}</TooltipContent>
              </Tooltip>
            ) : null}
          </div>
          <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {unit}
          </span>
        </div>
        <NumberInput
          min={min}
          max={max}
          step={step}
          value={safe}
          locale="es-EC"
          format={{ maximumFractionDigits: 4 }}
          onValueChange={apply}
        >
          <NumberInputGroup>
            <NumberInputControl inputMode="decimal" />
          </NumberInputGroup>
        </NumberInput>
        {error ? <FieldError>{error}</FieldError> : null}
        {hint && !error ? <FieldDescription>{hint}</FieldDescription> : null}
      </Field>
      <Slider min={min} max={max} step={step} value={safe} onValueChange={apply}>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label={`${label}, deslizador`} />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </div>
  );
}
