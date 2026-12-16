import { useContext } from "react";
import {FinanceContext} from '../../frontend/src/context/FinanceContext';
import { formatCurrency } from '../src/lib/utils';

function ExpenseByCategoryChart(){
    const finance = useContext(FinanceContext);
    const expenses = finance?.expenses??[];

    const expenseByCategory = Object.values(
        expenses.reduce((acc, expense) => {
        if (!acc[expense.category]) {
        acc[expense.category] = {
            name: expense.category,
            value: 0
        };
        }

        acc[expense.category].value += expense.amount;

        return acc;
    }, {} as Record<string, { name: string; value: number }>)
    );
    const ranked = [...expenseByCategory].sort((a, b) => b.value - a.value);
    const total = ranked.reduce((sum, c) => sum + c.value, 0);

    return(
        <div className="panel min-w-0 p-5">
            <h2 className="panel-title">Expenses by category</h2>
            <p className="mt-0.5 text-[13px] leading-5 text-fg-3">Share of all spending</p>
            {ranked.length === 0 ? (
                <p className="flex min-h-[240px] items-center justify-center text-sm text-fg-3">No expenses yet</p>
            ) : (
                <ul className="mt-6 space-y-5">
                    {ranked.map((c, index) => {
                        const share = total > 0 ? (c.value / total) * 100 : 0;
                        return (
                            <li key={c.name}>
                                <div className="flex items-baseline justify-between gap-3 text-sm">
                                    <span className="min-w-0 truncate text-fg">{c.name}</span>
                                    <span className="shrink-0 font-mono text-xs tabular-nums text-fg-2">
                                        {formatCurrency(c.value)}
                                        <span className="ml-2 inline-block w-9 text-right text-fg-3">{share.toFixed(0)}%</span>
                                    </span>
                                </div>
                                <div className="mt-2 h-1 overflow-hidden rounded-full bg-raised">
                                    <div className={`h-full rounded-full ${index === 0 ? 'bg-accent-ink' : 'bg-[#5c5c62]'}`} style={{ width: `${share}%` }} />
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    )
}

export default ExpenseByCategoryChart;