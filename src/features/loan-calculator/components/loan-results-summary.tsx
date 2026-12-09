import type { CurrencyCode, LoanEmiResult } from '../types/loan-calculator';
import { CURRENCIES, formatCurrencyAmount } from '../utils/loan-formatters';

interface LoanResultsSummaryProps {
  result: LoanEmiResult | null;
  currency: CurrencyCode;
}

interface ResultItemConfig {
  id: string;
  label: string;
  subLabel?: string;
  value: number | null;
  featured?: boolean;
}

export function LoanResultsSummary({ result, currency }: LoanResultsSummaryProps) {
  const isDisabled = result === null;
  const currencySymbol = CURRENCIES[currency].symbol;

  const items: ResultItemConfig[] = [
    {
      id: 'loan-emi',
      label: 'Loan EMI',
      value: result?.monthlyEmi ?? null,
      featured: true,
    },
    {
      id: 'total-interest',
      label: 'Total Interest Payable',
      value: result?.totalInterest ?? null,
    },
    {
      id: 'total-payment',
      label: 'Total Payment',
      subLabel: '(Principal + Interest)',
      value: result?.totalPayment ?? null,
    },
  ];

  return (
    <section
      aria-label="Loan calculation results"
      aria-live="polite"
      aria-disabled={isDisabled}
      className={`transition-opacity ${
        isDisabled ? 'pointer-events-none opacity-45 select-none' : ''
      }`}
    >
      {items.map((item, index) => (
        <div
          key={item.id}
          className={`flex flex-col items-center py-5 text-center sm:py-6 ${
            index > 0 ? 'border-t border-dashed border-divider-dashed' : ''
          }`}
        >
          <p className="text-[14px] leading-snug font-normal text-slate sm:text-[15px]">
            {item.label}
            {item.subLabel ? (
              <span className="block">{item.subLabel}</span>
            ) : null}
          </p>
          <p
            className={`mt-2 font-bold tracking-tight text-obsidian tabular-nums ${
              item.featured
                ? 'text-[26px] sm:text-[30px]'
                : 'text-[19px] sm:text-[21px]'
            }`}
          >
            {item.value === null
              ? `${currencySymbol} —`
              : formatCurrencyAmount(item.value, currency)}
          </p>
        </div>
      ))}
    </section>
  );
}
