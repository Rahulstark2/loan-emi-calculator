import { ThemeToggle } from './components/theme-toggle';
import { LoanCalculator } from './features/loan-calculator/components/loan-calculator';

export function App() {
  return (
    <main className="flex min-h-svh w-full flex-col items-center justify-center bg-paper px-4 py-8 sm:px-6">
      <header className="mb-5 flex w-full max-w-[820px] items-center justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-bold tracking-[-0.015em] text-obsidian sm:text-[24px]">
            Loan EMI Calculator
          </h1>
          <p className="text-xs text-slate sm:text-[13px]">
            Monthly installments, interest &amp; total payoff breakdown
          </p>
        </div>

        <ThemeToggle />
      </header>

      <LoanCalculator />
    </main>
  );
}

export default App;
