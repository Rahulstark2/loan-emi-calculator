import type { CurrencyCode, TenureUnit } from '../types/loan-calculator';

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  label: string;
  locale: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  INR: { code: 'INR', symbol: '₹', label: 'Indian Rupee', locale: 'en-IN' },
  USD: { code: 'USD', symbol: '$', label: 'US Dollar', locale: 'en-US' },
  EUR: { code: 'EUR', symbol: '€', label: 'Euro', locale: 'en-US' },
};

const formatters: Record<CurrencyCode, Intl.NumberFormat> = {
  INR: new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }),
  USD: new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }),
  EUR: new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }),
};

/**
 * Formats a numeric value using the locale grouping for the selected currency.
 */
export function formatCurrencyNumber(
  value: number,
  currency: CurrencyCode = 'INR',
): string {
  if (!Number.isFinite(value)) {
    return '0';
  }
  return formatters[currency].format(Math.round(value));
}

/**
 * Formats a numeric value prefixed with the selected currency symbol.
 */
export function formatCurrencyAmount(
  value: number,
  currency: CurrencyCode = 'INR',
): string {
  return `${CURRENCIES[currency].symbol} ${formatCurrencyNumber(value, currency)}`;
}

/**
 * Converts a display tenure value in the active unit ('yr' | 'mo') to total months.
 */
export function toTenureMonths(value: number, unit: TenureUnit): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return unit === 'yr' ? Math.round(value * 12) : Math.round(value);
}

/**
 * Converts total months into the display value for the active unit ('yr' | 'mo').
 */
export function fromTenureMonths(months: number, unit: TenureUnit): number {
  if (!Number.isFinite(months)) {
    return 0;
  }
  if (unit === 'mo') {
    return Math.round(months);
  }
  const years = months / 12;
  return Number.isInteger(years) ? years : Number(years.toFixed(1));
}
