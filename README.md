# Loan EMI Calculator

A responsive, single-view Loan EMI Calculator built with React 19, TypeScript, Vite, Tailwind CSS v4, and Recharts.

## What It Does

- Calculates **Monthly Loan EMI**, **Total Interest Payable**, and **Total Payment (Principal + Interest)** in real time.
- Displays a **Principal vs. Interest Breakdown** pie chart with dynamic percentage labels and hover tooltips.
- Keeps numeric inputs and range sliders synchronized for **Loan Amount**, **Interest Rate**, and **Loan Tenure**.
- Supports switching tenure between **Years (`Yr`)** and **Months (`Mo`)**, switching currency (**`₹` / `$` / `€`**), resetting to defaults, and toggling **Light / Dark** mode.
- Includes a standalone **`<emi-calculator>`** Web Component bundle for embedding in any HTML page.

## Formula Used

For a principal $P$, annual interest rate $R\%$, and tenure $n$ months:

$$r = \frac{R}{12 \times 100}$$

$$\text{EMI} = \frac{P \times r \times (1 + r)^n}{(1 + r)^n - 1}$$

- **0% Interest Fallback** (`calculateLoanEmi`): When $R = 0$, $\text{EMI} = \frac{P}{n}$ and $\text{Total Interest} = 0$.
- **Totals**:
  - $\text{Total Interest} = \text{round}((\text{EMI}_{\text{raw}} \times n) - P)$
  - $\text{Total Payment} = P + \text{Total Interest}$
  - Displayed EMI is rounded to the nearest whole currency unit.

## How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run unit tests (Vitest)
npm test

# Lint code (Oxlint)
npm run lint

# Type-check and build production app (outputs to dist/)
npm run build

# Build standalone <emi-calculator> Web Component (outputs to dist-wc/emi-calculator.js)
npm run build:wc
```

## Validation Rules

- **Sanitization**: Letters, negative signs, and extra decimal points are stripped as you type.
- **Required fields**: Clearing any field and leaving it triggers an inline error with `aria-invalid="true"` and disables the results/chart.
- **Allowed ranges** (out-of-range values show an inline error and disable calculation):
  - **Loan Amount**: `0` to `100,000,000` (`0` to `10Cr` / `100M`)
  - **Interest Rate**: `1%` to `40%` (decimals allowed, normalized to 2 decimal places on blur)
  - **Loan Tenure**: `1` to `30` years (`1` to `360` months)

## Design Decisions & Assumptions

- **Single source of truth for tenure**: Tenure is stored internally in months (`tenureMonths`) so toggling between `Yr` and `Mo` keeps the same duration without rounding drift.
- **Derived state**: EMI results and pie chart percentages are computed directly during render rather than duplicated in state.
- **Currency formatting without FX**: Switching `₹` / `$` / `€` updates the currency symbol, scale labels (`Cr` vs `M`), and number grouping (`en-IN` vs `en-US`) without converting the numeric amount.
- **System-first theming**: Dark mode uses `<meta name="color-scheme">` + CSS `light-dark()` so it follows the OS preference by default and stores an override in `localStorage` only when pinned against the system theme.
- **Shadow DOM packaging**: The `<emi-calculator>` custom element mounts React inside an open shadow root with inlined CSS for style isolation.
