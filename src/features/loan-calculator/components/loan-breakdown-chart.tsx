import { Pie, PieChart } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '../../../components/chart';
import type { ChartConfig } from '../../../components/chart';
import type { CurrencyCode, LoanEmiResult } from '../types/loan-calculator';
import { formatCurrencyAmount } from '../utils/loan-formatters';

interface LoanBreakdownChartProps {
  principalAmount: number | null;
  result: LoanEmiResult | null;
  currency: CurrencyCode;
}

interface PieLabelRenderProps {
  cx?: number;
  cy?: number;
  midAngle?: number;
  outerRadius?: number;
  name?: string;
  value?: number;
  fill?: string;
}

const chartConfig = {
  value: {
    label: 'Amount',
  },
  principal: {
    label: 'Principal',
    color: 'var(--chart-1)',
  },
  interest: {
    label: 'Interest',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig;

const RADIAN = Math.PI / 180;

export function LoanBreakdownChart({
  principalAmount,
  result,
  currency,
}: LoanBreakdownChartProps) {
  const isValid =
    principalAmount !== null &&
    result !== null &&
    principalAmount > 0 &&
    result.totalPayment > 0;

  if (!isValid) {
    return (
      <section
        aria-label="Principal vs. Interest Breakdown"
        className="flex h-full flex-col items-center justify-center py-6 text-center"
      >
        <h2 className="text-[15px] font-semibold text-charcoal sm:text-[16px]">
          Principal vs. Interest Breakdown
        </h2>
        <p className="py-10 text-sm text-slate">
          Enter valid loan details to view breakdown.
        </p>
      </section>
    );
  }

  const totalPayment = result.totalPayment;
  const principalPercentage = (principalAmount / totalPayment) * 100;
  const interestPercentage = (result.totalInterest / totalPayment) * 100;

  const chartData = [
    {
      name: 'Principal',
      value: principalAmount,
      fill: 'var(--color-principal)',
    },
    {
      name: 'Interest',
      value: result.totalInterest,
      fill: 'var(--color-interest)',
    },
  ];

  function renderSliceLabel({
    cx = 0,
    cy = 0,
    midAngle = 0,
    outerRadius = 0,
    name,
    value,
    fill,
  }: PieLabelRenderProps) {
    if (typeof value !== 'number' || value <= 0) {
      return null;
    }

    const cos = Math.cos(-midAngle * RADIAN);
    const sin = Math.sin(-midAngle * RADIAN);
    const labelRadius = outerRadius + 24;
    const x = cx + labelRadius * cos;
    const y = cy + labelRadius * sin;

    const isVertical = Math.abs(cos) < 0.25;
    const textAnchor = isVertical ? 'middle' : cos >= 0 ? 'start' : 'end';
    const dy = isVertical ? (sin >= 0 ? 10 : -4) : 4;
    const pct = name === 'Principal' ? principalPercentage : interestPercentage;

    return (
      <text
        x={x}
        y={y}
        dy={dy}
        fill={fill ?? 'var(--color-obsidian)'}
        textAnchor={textAnchor}
        className="text-[12px] font-medium"
      >
        {`${name} (${pct.toFixed(1)}%)`}
      </text>
    );
  }

  return (
    <section
      aria-label="Principal vs. Interest Breakdown"
      className="flex h-full flex-col items-center justify-center py-6 text-center"
    >
      <h2 className="text-[15px] font-semibold text-charcoal sm:text-[16px]">
        Principal vs. Interest Breakdown
      </h2>

      <ChartContainer
        config={chartConfig}
        className="mx-auto mt-2 h-[250px] w-full max-w-[420px] pb-0"
      >
        <PieChart margin={{ top: 16, right: 48, bottom: 16, left: 48 }}>
          <ChartTooltip
            content={
              <ChartTooltipContent
                valueFormatter={(val) => formatCurrencyAmount(val, currency)}
              />
            }
          />
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            startAngle={90}
            endAngle={-270}
            outerRadius={64}
            isAnimationActive={false}
            label={renderSliceLabel}
          />
        </PieChart>
      </ChartContainer>
    </section>
  );
}
