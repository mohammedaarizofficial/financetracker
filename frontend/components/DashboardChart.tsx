import { useContext } from 'react';
import { ResponsiveLine } from '@nivo/line';
import { FinanceContext } from '../src/context/FinanceContext';
import { formatCurrency } from '../src/lib/utils';

function compact(value: number): string {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
    if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
    return `₹${value}`;
}

const INCOME = '#0a7d52';
const EXPENSE = '#e8452c';

function DashboardChart() {
    const finance = useContext(FinanceContext);
    const income = finance?.incomes ?? [];
    const expense = finance?.expenses ?? [];

    // Combine and sort all transactions by date
    const allTransactions = [
        ...income.map((i) => ({
            date: new Date(i.date).toISOString().split('T')[0],
            income: i.amount,
            expense: 0,
        })),
        ...expense.map((e) => ({
            date: new Date(e.date).toISOString().split('T')[0],
            income: 0,
            expense: e.amount,
        })),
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
    const rows = Object.values(groupedByDate).map((item) => {
        cumulativeIncome += item.income;
        cumulativeExpense += item.expense;
        return {
            label: new Date(item.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
            Income: cumulativeIncome,
            Expense: cumulativeExpense,
        };
    });

    if (rows.length === 0) {
        return (
            <div className="flex h-[360px] flex-col justify-center border-y border-rule">
                <p className="font-display text-4xl font-extrabold tracking-tighter">No line to draw yet.</p>
                <p className="mt-3 max-w-sm text-mute">Once you add a few entries, your running totals will be plotted here.</p>
            </div>
        );
    }

    const series = [
        { id: 'Income', color: INCOME, data: rows.map((r) => ({ x: r.label, y: r.Income })) },
        { id: 'Expense', color: EXPENSE, data: rows.map((r) => ({ x: r.label, y: r.Expense })) },
    ];

    return (
        <div className="h-[380px]">
            <ResponsiveLine
                data={series}
                colors={[INCOME, EXPENSE]}
                margin={{ top: 24, right: 28, bottom: 48, left: 64 }}
                xScale={{ type: 'point' }}
                yScale={{ type: 'linear', min: 0, max: 'auto' }}
                curve="monotoneX"
                lineWidth={3}
                enableArea
                areaOpacity={0.07}
                enableGridX={false}
                enablePoints
                pointSize={9}
                pointColor="#ece8df"
                pointBorderWidth={2.5}
                pointBorderColor={{ from: 'serieColor' }}
                axisTop={null}
                axisRight={null}
                axisBottom={{ tickSize: 0, tickPadding: 16 }}
                axisLeft={{ tickSize: 0, tickPadding: 14, format: (v) => compact(Number(v)) }}
                useMesh
                animate
                motionConfig="gentle"
                theme={{
                    text: { fontFamily: '"Geist Mono Variable", monospace', fontSize: 11, fill: '#6c685d' },
                    axis: { ticks: { text: { fill: '#6c685d' } } },
                    grid: { line: { stroke: '#cdc7b8', strokeDasharray: '2 5' } },
                    crosshair: { line: { stroke: '#121210', strokeWidth: 1, strokeDasharray: '3 3' } },
                }}
                tooltip={({ point }) => (
                    <div className="border-[1.5px] border-ink bg-sheet px-4 py-3 shadow-[4px_4px_0_0_#121210]">
                        <p className="label">{String(point.data.x)}</p>
                        <p className="mt-1 flex items-center gap-2 font-display text-lg font-bold tracking-tight">
                            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: point.seriesColor }} />
                            {String(point.seriesId)}
                            <span className="mono ml-3 text-sm font-medium">{formatCurrency(Number(point.data.y))}</span>
                        </p>
                    </div>
                )}
            />
        </div>
    );
}

export default DashboardChart;
