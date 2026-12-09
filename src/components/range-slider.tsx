import type { CSSProperties } from 'react';
import { clampValue } from '../utils/number';

export interface SliderTick {
  value: number;
  label: string;
}

export interface RangeSliderProps {
  id: string;
  value: number | null;
  min: number;
  max: number;
  step: number;
  ticks?: SliderTick[];
  ariaLabel: string;
  ariaValueText?: string;
  onChange: (nextValue: number) => void;
}

export function RangeSlider({
  id,
  value,
  min,
  max,
  step,
  ticks = [],
  ariaLabel,
  ariaValueText,
  onChange,
}: RangeSliderProps) {
  const clampedValue = clampValue(value ?? min, min, max);
  const range = max - min;
  const progressPercent = range > 0 ? ((clampedValue - min) / range) * 100 : 0;

  const sliderStyle = {
    '--slider-progress': `${progressPercent}%`,
  } as CSSProperties;

  function handleSliderChange(raw: string) {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
      return;
    }
    onChange(parsed);
  }

  return (
    <div className="w-full pt-1">
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={clampedValue}
        aria-label={ariaLabel}
        aria-valuetext={ariaValueText}
        style={sliderStyle}
        onChange={(e) => handleSliderChange(e.target.value)}
        className="loan-range-slider block w-full"
      />

      {ticks.length > 0 ? (
        <div className="relative mx-[10px] mt-0.5 h-8 select-none">
          {ticks.map((tick) => {
            const tickPercent = range > 0 ? ((tick.value - min) / range) * 100 : 0;
            return (
              <div
                key={tick.value}
                style={{ left: `${tickPercent}%` }}
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
              >
                <span className="h-2 w-px bg-tick-line" aria-hidden="true" />
                <span className="mt-1 whitespace-nowrap text-[11px] font-medium text-slate">
                  {tick.label}
                </span>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
