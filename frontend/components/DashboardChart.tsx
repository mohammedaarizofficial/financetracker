import { ComposedChart, Area, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { useContext } from "react";
import { FinanceContext } from "../src/context/FinanceContext";
import { formatCurrency } from "../src/lib/utils";

function DashboardChart() {
  const finance = useContext(FinanceContext);
  const income = finance?.incomes ?? [];
  const expense = finance?.expenses ?? [];

  // Combine and sort all transactions by date
  const allTransactions = [
    ...income.map(i => ({
      date: new Date(i.date).toISOString().split('T')[0],
      income: i.amount,
      expense: 0,
      type: 'income' as const
    })),
    ...expense.map(e => ({
      date: new Date(e.date).toISOString().split('T')[0],
      income: 0,
      expense: e.amount,
      type: 'expense' as const
    }))
  ].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Group by date and sum amounts
  const groupedByDate = allTransactions.reduce((acc, transaction) => {
    const date = transaction.date;
    if (!acc[date]) {
      acc[date] = { date, income: 0, expense: 0 };
    }
    acc[date].income += transaction.income;
    acc[date].expense += transaction.expense;
    return acc;
  }, {} as Record<string, { date: string; income: number; expense: number }>);

  // Convert to array and calculate cumulative values
  let cumulativeIncome = 0;
  let cumulativeExpense = 0;
  const data = Object.values(groupedByDate).map(item => {
    cumulativeIncome += item.income;
    cumulativeExpense += item.expense;
    return {
      date: new Date(item.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      Income: cumulativeIncome,
      Expense: cumulativeExpense,
      fullDate: item.date
    };
  });

  const mono = { fill: '#8b8b91', fontSize: 11, fontFamily: '"IBM Plex Mono", monospace' };

  return (
    <div className="panel flex min-w-0 flex-col p-5 lg:col-span-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="panel-title">Income vs expenses</h2>
          <p className="mt-0.5 text-[13px] leading-5 text-fg-3">Running totals</p>
        </div>
        <div className="flex gap-4 text-xs text-fg-2">
          <span className="flex items-center gap-2"><i className="h-0.5 w-4 rounded-full bg-accent-ink" />Income</span>
          <span className="flex items-center gap-2"><i className="h-0.5 w-4 rounded-full bg-fg-3" />Expenses</span>
        </div>
      </div>
      {data.length === 0 ? (
        <p className="flex min-h-[240px] flex-1 items-center justify-center text-sm text-fg-3">No transactions yet</p>
      ) : (
        <div className="mt-6">
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={data} margin={{ top: 4, right: 24, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="rgb(237 237 237 / 0.06)" />
              <XAxis dataKey="date" tick={mono} axisLine={false} tickLine={false} tickMargin={12} minTickGap={24} />
              <YAxis
                width={52}
                tick={mono}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => {
                  if (value >= 10000000) return `₹${+(value / 10000000).toFixed(1)}Cr`;
                  if (value >= 100000) return `₹${+(value / 100000).toFixed(1)}L`;
                  if (value >= 1000) return `₹${+(value / 1000).toFixed(1)}K`;
                  return `₹${value}`;
                }}
              />
              <Tooltip
                cursor={{ stroke: 'rgb(237 237 237 / 0.16)' }}
                contentStyle={{
                  backgroundColor: '#232325',
                  border: '1px solid rgb(237 237 237 / 0.08)',
                  borderRadius: 8,
                  fontSize: 12,
                }}
                itemStyle={{ color: '#ededed', fontFamily: '"IBM Plex Mono", monospace' }}
                labelStyle={{ color: '#a1a1a6', marginBottom: 4 }}
                formatter={(value, name) => [formatCurrency(Number(value ?? 0)), name]}
              />
              <Area type="monotone" dataKey="Income" stroke="#4fb3a9" strokeWidth={2} fill="#4fb3a9" fillOpacity={0.08} dot={false} activeDot={{ r: 4, strokeWidth: 0 }} isAnimationActive={false} />
              <Line type="monotone" dataKey="Expense" name="Expenses" stroke="#8b8b91" strokeWidth={1.5} dot={false} activeDot={{ r: 4, strokeWidth: 0 }} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default DashboardChart;
