export type TenureUnit = 'yr' | 'mo';

export type CurrencyCode = 'INR' | 'USD' | 'EUR';

export interface LoanCalculatorState {
  loanAmount: number | null;
  interestRate: number | null;
  tenureMonths: number | null;
  tenureUnit: TenureUnit;
  currency: CurrencyCode;
}

export interface LoanEmiResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayment: number;
}
