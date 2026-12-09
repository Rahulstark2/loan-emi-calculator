import { describe, expect, it } from 'vitest';
import { calculateLoanEmi } from './calculate-emi';

describe('calculateLoanEmi', () => {
  it('calculates monthly EMI, total interest, and total payment for standard loan', () => {
    const result = calculateLoanEmi(5_000_000, 9, 240);

    expect(result).toEqual({
      monthlyEmi: 44_986,
      totalInterest: 5_796_711,
      totalPayment: 10_796_711,
    });
  });

  it('calculates default loan values (₹51,00,000 at 9% for 20 years)', () => {
    const result = calculateLoanEmi(5_100_000, 9, 240);

    expect(result).toEqual({
      monthlyEmi: 45_886,
      totalInterest: 5_912_646,
      totalPayment: 11_012_646,
    });
  });

  it('supports decimal annual interest rates', () => {
    const result = calculateLoanEmi(1_000_000, 8.5, 120);

    expect(result).toEqual({
      monthlyEmi: 12_399,
      totalInterest: 487_828,
      totalPayment: 1_487_828,
    });
  });

  it('handles 0% interest rate without dividing by zero (EMI = P / n)', () => {
    const result = calculateLoanEmi(1_200_000, 0, 24);

    expect(result).toEqual({
      monthlyEmi: 50_000,
      totalInterest: 0,
      totalPayment: 1_200_000,
    });
  });

  it('rounds 0% interest EMI to nearest rupee and preserves principal as total payment', () => {
    const result = calculateLoanEmi(100_000, 0, 12);

    expect(result).toEqual({
      monthlyEmi: 8_333,
      totalInterest: 0,
      totalPayment: 100_000,
    });
  });

  it('handles single-month tenure accurately', () => {
    const result = calculateLoanEmi(120_000, 12, 1);

    expect(result).toEqual({
      monthlyEmi: 121_200,
      totalInterest: 1_200,
      totalPayment: 121_200,
    });
  });

  it('returns zeros for non-positive principal or tenure, negative rate, or non-finite inputs', () => {
    const zeroResult = { monthlyEmi: 0, totalInterest: 0, totalPayment: 0 };

    expect(calculateLoanEmi(0, 9, 12)).toEqual(zeroResult);
    expect(calculateLoanEmi(-100_000, 9, 12)).toEqual(zeroResult);
    expect(calculateLoanEmi(100_000, 9, 0)).toEqual(zeroResult);
    expect(calculateLoanEmi(100_000, 9, -12)).toEqual(zeroResult);
    expect(calculateLoanEmi(100_000, -1, 12)).toEqual(zeroResult);
    expect(calculateLoanEmi(Number.NaN, 9, 12)).toEqual(zeroResult);
    expect(calculateLoanEmi(100_000, Number.POSITIVE_INFINITY, 12)).toEqual(zeroResult);
  });
});
