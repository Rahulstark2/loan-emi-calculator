import type { LoanEmiResult } from '../types/loan-calculator';

/**
 * Calculates monthly EMI, total interest payable, and total payment
 * using the standard reducing-balance formula with a 0% interest fallback.
 */
export function calculateLoanEmi(
  principal: number,
  annualInterestRate: number,
  tenureMonths: number,
): LoanEmiResult {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualInterestRate) ||
    !Number.isFinite(tenureMonths) ||
    principal <= 0 ||
    tenureMonths <= 0 ||
    annualInterestRate < 0
  ) {
    return {
      monthlyEmi: 0,
      totalInterest: 0,
      totalPayment: 0,
    };
  }

  const roundedPrincipal = Math.round(principal);
  const months = Math.round(tenureMonths);

  if (annualInterestRate === 0) {
    const rawEmi = roundedPrincipal / months;
    return {
      monthlyEmi: Math.round(rawEmi),
      totalInterest: 0,
      totalPayment: roundedPrincipal,
    };
  }

  const monthlyRate = annualInterestRate / 12 / 100;
  const growthFactor = (1 + monthlyRate) ** months;
  const rawEmi =
    (roundedPrincipal * monthlyRate * growthFactor) / (growthFactor - 1);

  const monthlyEmi = Math.round(rawEmi);
  const totalInterest = Math.max(0, Math.round(rawEmi * months - roundedPrincipal));
  const totalPayment = roundedPrincipal + totalInterest;

  return {
    monthlyEmi,
    totalInterest,
    totalPayment,
  };
}
