import { useContext } from 'react';
import { motion } from 'motion/react';
import { FinanceContext } from '../src/context/FinanceContext';
import { formatCurrency } from '../src/lib/utils';

function CategoryBars() {
    const finance = useContext(FinanceContext);
    const expenses = finance?.expenses ?? [];

    const expenseByCategory = Object.values(
        expenses.reduce((acc, expense) => {
            if (!acc[expense.category]) {
                acc[expense.category] = {
                    name: expense.category,
                    value: 0,
                };
            }

            acc[expense.category].value += expense.amount;

            return acc;
        }, {} as Record<string, { name: string; value: number }>)
    ).sort((a, b) => b.value - a.value);

    const total = expenseByCategory.reduce((sum, item) => sum + item.value, 0);
    const top = expenseByCategory[0]?.value ?? 1;

    if (expenseByCategory.length === 0) {
        return (
            <div className="border-t-[1.5px] border-ink py-12">
                <p className="font-display text-3xl font-extrabold tracking-tighter">No spending yet.</p>
                <p className="mt-3 max-w-xs text-mute">Add an expense and this fills in with where the money went.</p>
            </div>
        );
    }

    return (
        <ol className="border-t-[1.5px] border-ink">
            {expenseByCategory.map((item, index) => (
                <li key={item.name} className="border-b border-rule py-4">
                    <div className="flex items-baseline justify-between gap-4">
                        <span className="flex min-w-0 items-baseline gap-3">
                            <span className="mono text-xs text-mute">{String(index + 1).padStart(2, '0')}</span>
                            <span className="truncate font-display text-xl font-bold tracking-tight">{item.name}</span>
                        </span>
                        <span className="mono shrink-0 text-sm font-medium">{formatCurrency(item.value)}</span>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                        <div className="h-3 flex-1 bg-ink/10">
                            <motion.div
                                className={`h-full origin-left ${index === 0 ? 'bg-expense' : 'bg-ink'}`}
                                style={{ width: `${(item.value / top) * 100}%` }}
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.9, delay: 0.1 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                            />
                        </div>
                        <span className="mono w-10 text-right text-xs text-mute">{((item.value / total) * 100).toFixed(0)}%</span>
                    </div>
                </li>
            ))}
        </ol>
    );
}

export default CategoryBars;
