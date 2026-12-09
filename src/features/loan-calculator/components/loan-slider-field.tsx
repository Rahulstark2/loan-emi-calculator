import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { NumericInput } from '../../../components/numeric-input';
import { RangeSlider } from '../../../components/range-slider';
import type { SliderTick } from '../../../components/range-slider';

interface LoanSliderFieldProps {
  label: string;
  value: number | null;
  min: number;
  sliderMin?: number;
  max: number;
  step: number;
  ticks: SliderTick[];
  formatDisplay: (value: number) => string;
  formatAriaValue: (value: number) => string;
  allowDecimal?: boolean;
  requiredMessage?: string;
  validationMessage?: string;
  onChange: (nextValue: number | null) => void;
  addon: ReactNode;
}

export function LoanSliderField({
  label,
  value,
  min,
  sliderMin,
  max,
  step,
  ticks,
  formatDisplay,
  formatAriaValue,
  allowDecimal = false,
  requiredMessage,
  validationMessage,
  onChange,
  addon,
}: LoanSliderFieldProps) {
  const inputId = useId();
  const sliderId = useId();
  const errorId = useId();
  const [hasBlurred, setHasBlurred] = useState(false);

  const activeError =
    value === null && hasBlurred
      ? (requiredMessage ?? `${label} is required.`)
      : validationMessage;

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-center sm:gap-5">
        <label
          htmlFor={inputId}
          className="text-left text-[15px] font-medium text-charcoal sm:w-44 sm:text-right"
        >
          {label}
        </label>

        <NumericInput
          id={inputId}
          value={value}
          min={min}
          max={max}
          allowDecimal={allowDecimal}
          required
          formatDisplay={formatDisplay}
          onChange={onChange}
          onBlur={() => setHasBlurred(true)}
          ariaInvalid={Boolean(activeError)}
          ariaDescribedBy={activeError ? errorId : undefined}
          addon={addon}
        />
      </div>

      {activeError ? (
        <p id={errorId} role="status" className="text-center text-xs text-error">
          {activeError}
        </p>
      ) : null}

      <RangeSlider
        id={sliderId}
        value={value}
        min={sliderMin ?? min}
        max={max}
        step={step}
        ticks={ticks}
        ariaLabel={`${label} slider`}
        ariaValueText={formatAriaValue(value ?? min)}
        onChange={(nextValue) => onChange(Math.max(min, nextValue))}
      />
    </section>
  );
}
