import { useState } from 'react';
import type { SliderTick } from '../../../components/range-slider';
import type {
  CurrencyCode,
  LoanCalculatorState,
  TenureUnit,
} from '../types/loan-calculator';
import { calculateLoanEmi } from '../utils/calculate-emi';
import {
  CURRENCIES,
  formatCurrencyNumber,
  fromTenureMonths,
  toTenureMonths,
} from '../utils/loan-formatters';
import { LoanBreakdownChart } from './loan-breakdown-chart';
import { LoanResultsSummary } from './loan-results-summary';
import { LoanSliderField } from './loan-slider-field';

const LOAN_AMOUNT_MIN = 0;
const LOAN_AMOUNT_MAX = 100_000_000;
const LOAN_AMOUNT_STEP = 100_000;

const INTEREST_RATE_MIN = 1;
const INTEREST_RATE_MAX = 40;
const INTEREST_RATE_STEP = 0.1;

const TENURE_MIN_MONTHS = 1;
const TENURE_MAX_MONTHS = 360;

const LOAN_AMOUNT_TICKS_INR: SliderTick[] = [
  { value: 0, label: '0' },
  { value: 20_000_000, label: '2Cr' },
  { value: 40_000_000, label: '4Cr' },
  { value: 60_000_000, label: '6Cr' },
  { value: 80_000_000, label: '8Cr' },
  { value: 100_000_000, label: '10Cr' },
];

const LOAN_AMOUNT_TICKS_INTL: SliderTick[] = [
  { value: 0, label: '0' },
  { value: 20_000_000, label: '20M' },
  { value: 40_000_000, label: '40M' },
  { value: 60_000_000, label: '60M' },
  { value: 80_000_000, label: '80M' },
  { value: 100_000_000, label: '100M' },
];

const CURRENCY_OPTIONS: CurrencyCode[] = ['INR', 'USD', 'EUR'];

const INTEREST_RATE_TICKS: SliderTick[] = [
  { value: 1, label: '1%' },
  { value: 10, label: '10%' },
  { value: 20, label: '20%' },
  { value: 30, label: '30%' },
  { value: 40, label: '40%' },
];

const TENURE_YEAR_TICKS: SliderTick[] = [
  { value: 0, label: '0' },
  { value: 5, label: '5' },
  { value: 10, label: '10' },
  { value: 15, label: '15' },
  { value: 20, label: '20' },
  { value: 25, label: '25' },
  { value: 30, label: '30' },
];

const TENURE_MONTH_TICKS: SliderTick[] = [
  { value: 0, label: '0' },
  { value: 60, label: '60' },
  { value: 120, label: '120' },
  { value: 180, label: '180' },
  { value: 240, label: '240' },
  { value: 300, label: '300' },
  { value: 360, label: '360' },
];

const INITIAL_STATE: LoanCalculatorState = {
  loanAmount: 5_100_000,
  interestRate: 9,
  tenureMonths: 240,
  tenureUnit: 'yr',
  currency: 'INR',
};

export function LoanCalculator() {
  const [state, setState] = useState<LoanCalculatorState>(INITIAL_STATE);

  const loanAmountTicks =
    state.currency === 'INR' ? LOAN_AMOUNT_TICKS_INR : LOAN_AMOUNT_TICKS_INTL;
  const currencySymbol = CURRENCIES[state.currency].symbol;
  const tenureDisplayValue =
    state.tenureMonths === null
      ? null
      : fromTenureMonths(state.tenureMonths, state.tenureUnit);
  const tenureMaxDisplay = state.tenureUnit === 'yr' ? 30 : 360;
  const tenureTicks = state.tenureUnit === 'yr' ? TENURE_YEAR_TICKS : TENURE_MONTH_TICKS;
  const isDefaultState =
    state.loanAmount === INITIAL_STATE.loanAmount &&
    state.interestRate === INITIAL_STATE.interestRate &&
    state.tenureMonths === INITIAL_STATE.tenureMonths &&
    state.tenureUnit === INITIAL_STATE.tenureUnit &&
    state.currency === INITIAL_STATE.currency;
  const isInvalidInput =
    state.loanAmount === null ||
    state.loanAmount < LOAN_AMOUNT_MIN ||
    state.loanAmount > LOAN_AMOUNT_MAX ||
    state.interestRate === null ||
    state.interestRate < INTEREST_RATE_MIN ||
    state.interestRate > INTEREST_RATE_MAX ||
    state.tenureMonths === null ||
    state.tenureMonths < TENURE_MIN_MONTHS ||
    state.tenureMonths > TENURE_MAX_MONTHS;

  const emiResult = isInvalidInput
    ? null
    : calculateLoanEmi(
        state.loanAmount as number,
        state.interestRate as number,
        state.tenureMonths as number,
      );

  function handleLoanAmountChange(nextAmount: number | null) {
    setState((prev) => ({
      ...prev,
      loanAmount: nextAmount === null ? null : Math.round(nextAmount),
    }));
  }

  function handleInterestRateChange(nextRate: number | null) {
    setState((prev) => ({
      ...prev,
      interestRate:
        nextRate === null ? null : Number(nextRate.toFixed(2)),
    }));
  }

  function handleTenureValueChange(nextDisplayValue: number | null) {
    const months =
      nextDisplayValue === null
        ? null
        : toTenureMonths(nextDisplayValue, state.tenureUnit);
    setState((prev) => ({
      ...prev,
      tenureMonths: months,
    }));
  }

  function handleTenureUnitChange(nextUnit: TenureUnit) {
    setState((prev) => ({
      ...prev,
      tenureUnit: nextUnit,
    }));
  }

  function handleCurrencyChange(nextCurrency: CurrencyCode) {
    setState((prev) => ({
      ...prev,
      currency: nextCurrency,
    }));
  }

  function handleReset() {
    setState(INITIAL_STATE);
  }

  return (
    <div
      className="w-full max-w-[820px] rounded-md border border-calc-border bg-calc-surface px-5 py-7 sm:px-10 sm:py-9"
      data-tenure-months={state.tenureMonths}
    >
      <div className="flex flex-col gap-7 sm:gap-8">
        <LoanSliderField
          label="Loan Amount"
          value={state.loanAmount}
          min={LOAN_AMOUNT_MIN}
          max={LOAN_AMOUNT_MAX}
          step={LOAN_AMOUNT_STEP}
          ticks={loanAmountTicks}
          formatDisplay={(val) => formatCurrencyNumber(val, state.currency)}
          formatAriaValue={(val) =>
            `${currencySymbol}${formatCurrencyNumber(val, state.currency)}`
          }
          requiredMessage="Loan Amount is required."
          rangeMessage={`Loan Amount must be between ${currencySymbol} ${formatCurrencyNumber(LOAN_AMOUNT_MIN, state.currency)} and ${currencySymbol} ${formatCurrencyNumber(LOAN_AMOUNT_MAX, state.currency)}.`}
          onChange={handleLoanAmountChange}
          addon={
            <div
              role="group"
              aria-label="Currency"
              className="inline-flex shrink-0 overflow-hidden rounded-r border border-input-border"
            >
              {CURRENCY_OPTIONS.map((code, index) => {
                const meta = CURRENCIES[code];
                const isSelected = state.currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-label={meta.label}
                    aria-pressed={isSelected}
                    onClick={() => handleCurrencyChange(code)}
                    className={`w-9 cursor-pointer px-2 py-2 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-slider-orange-focus ${
                      index > 0 ? 'border-l border-input-border' : ''
                    } ${
                      isSelected
                        ? 'bg-toggle-active text-obsidian'
                        : 'bg-addon-bg text-charcoal hover:bg-addon-hover'
                    }`}
                  >
                    {meta.symbol}
                  </button>
                );
              })}
            </div>
          }
        />

        <LoanSliderField
          label="Interest Rate"
          value={state.interestRate}
          min={INTEREST_RATE_MIN}
          max={INTEREST_RATE_MAX}
          step={INTEREST_RATE_STEP}
          ticks={INTEREST_RATE_TICKS}
          allowDecimal
          requiredMessage="Interest Rate is required."
          rangeMessage={`Interest Rate must be between ${INTEREST_RATE_MIN}% and ${INTEREST_RATE_MAX}%.`}
          formatDisplay={(val) => String(val)}
          formatAriaValue={(val) => `${val}%`}
          onChange={handleInterestRateChange}
          addon={
            <span
              className="inline-flex w-11 shrink-0 items-center justify-center rounded-r border border-input-border bg-addon-bg text-[15px] font-medium text-charcoal select-none"
              aria-hidden="true"
            >
              %
            </span>
          }
        />

        <LoanSliderField
          label="Loan Tenure"
          value={tenureDisplayValue}
          min={1}
          sliderMin={0}
          max={tenureMaxDisplay}
          step={1}
          ticks={tenureTicks}
          allowDecimal={state.tenureUnit === 'yr'}
          formatDisplay={(val) => String(val)}
          formatAriaValue={(val) =>
            `${val} ${state.tenureUnit === 'yr' ? 'years' : 'months'} (${state.tenureMonths ?? 0} months)`
          }
          requiredMessage="Loan Tenure is required."
          rangeMessage={`Loan Tenure must be between 1 and ${tenureMaxDisplay} ${state.tenureUnit === 'yr' ? 'years' : 'months'}.`}
          onChange={handleTenureValueChange}
          addon={
            <div
              role="group"
              aria-label="Loan tenure unit"
              className="inline-flex shrink-0 overflow-hidden rounded-r border border-input-border"
            >
              <button
                type="button"
                aria-pressed={state.tenureUnit === 'yr'}
                onClick={() => handleTenureUnitChange('yr')}
                className={`w-11 cursor-pointer px-2 py-2 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-slider-orange-focus ${
                  state.tenureUnit === 'yr'
                    ? 'bg-toggle-active text-obsidian'
                    : 'bg-addon-bg text-charcoal hover:bg-addon-hover'
                }`}
              >
                Yr
              </button>
              <button
                type="button"
                aria-pressed={state.tenureUnit === 'mo'}
                onClick={() => handleTenureUnitChange('mo')}
                className={`w-11 cursor-pointer border-l border-input-border px-2 py-2 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-slider-orange-focus ${
                  state.tenureUnit === 'mo'
                    ? 'bg-toggle-active text-obsidian'
                    : 'bg-addon-bg text-charcoal hover:bg-addon-hover'
                }`}
              >
                Mo
              </button>
            </div>
          }
        />
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={handleReset}
          disabled={isDefaultState}
          className="cursor-pointer rounded-full border border-input-border bg-paper px-5 py-2 text-sm font-medium text-charcoal transition-colors hover:bg-addon-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slider-orange-focus disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-paper"
        >
          Reset
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 border-t border-calc-border md:grid-cols-2">
        <div className="md:border-r md:border-calc-border md:pr-6">
          <LoanResultsSummary result={emiResult} currency={state.currency} />
        </div>
        <div className="border-t border-calc-border md:border-t-0 md:pl-6">
          <LoanBreakdownChart
            principalAmount={state.loanAmount}
            result={emiResult}
            currency={state.currency}
          />
        </div>
      </div>
    </div>
  );
}
