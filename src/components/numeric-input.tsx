import { useState } from 'react';
import type { ReactNode } from 'react';
import { clampValue, parseNumericInput, sanitizeNumericInput } from '../utils/number';

export interface NumericInputProps {
  id: string;
  value: number | null;
  min: number;
  max: number;
  allowDecimal?: boolean;
  required?: boolean;
  formatDisplay: (value: number) => string;
  onChange: (nextValue: number | null) => void;
  onBlur?: () => void;
  ariaInvalid?: boolean;
  ariaDescribedBy?: string;
  addon?: ReactNode;
}

export function NumericInput({
  id,
  value,
  min,
  max,
  allowDecimal = false,
  required = false,
  formatDisplay,
  onChange,
  onBlur,
  ariaInvalid,
  ariaDescribedBy,
  addon,
}: NumericInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [draft, setDraft] = useState(() =>
    value === null ? '' : formatDisplay(value),
  );

  function handleTextChange(raw: string) {
    const sanitized = sanitizeNumericInput(raw, allowDecimal);
    setDraft(sanitized);
    if (sanitized.trim() === '') {
      onChange(null);
      return;
    }
    const parsed = parseNumericInput(sanitized);
    if (parsed === null) {
      return;
    }
    const next = allowDecimal ? parsed : Math.round(parsed);
    onChange(clampValue(next, min, max));
  }

  function handleTextFocus() {
    setIsFocused(true);
    setDraft(value === null ? '' : String(value));
  }

  function handleTextBlur() {
    setIsFocused(false);
    if (draft.trim() === '') {
      onChange(null);
      setDraft('');
      onBlur?.();
      return;
    }
    const parsed = parseNumericInput(draft);
    if (parsed === null) {
      setDraft(value === null ? '' : formatDisplay(value));
      onBlur?.();
      return;
    }
    const normalized = allowDecimal ? Number(parsed.toFixed(2)) : Math.round(parsed);
    const clamped = clampValue(normalized, min, max);
    onChange(clamped);
    setDraft(formatDisplay(clamped));
    onBlur?.();
  }

  const displayValue = isFocused
    ? draft
    : value === null
      ? ''
      : formatDisplay(value);

  return (
    <div className="flex w-full items-stretch sm:w-[340px]">
      <input
        id={id}
        type="text"
        inputMode={allowDecimal ? 'decimal' : 'numeric'}
        required={required}
        value={displayValue}
        aria-invalid={ariaInvalid ? 'true' : undefined}
        aria-describedby={ariaDescribedBy}
        onFocus={handleTextFocus}
        onBlur={handleTextBlur}
        onChange={(e) => handleTextChange(e.target.value)}
        className={`min-w-0 flex-1 border bg-paper px-3.5 py-2 text-[15px] font-medium text-obsidian outline-none transition-colors ${
          ariaInvalid
            ? 'border-error focus:border-error'
            : 'border-input-border focus:border-slider-orange-focus'
        } ${addon ? 'rounded-l border-r-0' : 'rounded'}`}
      />
      {addon}
    </div>
  );
}
