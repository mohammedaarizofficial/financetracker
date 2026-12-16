import { useContext, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { FinanceContext } from '../context/FinanceContext.tsx';
import TransactionList from '../../components/TransactionList';
import EditTransactionModal from '../../components/EditTransactionModal';
import type { EditableTransaction } from '../../components/EditTransactionModal';
import Loader from '../../components/Loader';
import Money from '../../components/Money';
import Reveal from '../../components/Reveal';

function Expenses() {
    const finance = useContext(FinanceContext);
    const expense = finance?.expenses ?? [];
    const [editing, setEditing] = useState<EditableTransaction | null>(null);
    const totalExpense = expense.reduce((sum, num) => sum + num.amount, 0);

    const transactions = expense.map((e) => ({
        id: e.id,
        type: 'expense' as const,
        description: e.category,
        category: 'Expense',
        amount: e.amount,
        date: e.date,
    }));

    if (finance?.loading) {
        return <Loader />;
    }

    return (
        <>
            <header className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
                <div>
                    <p className="label">Spending</p>
                    <h1 className="mt-3 text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.9]">Expenses.</h1>
                </div>
                <div className="border-l-[1.5px] border-ink pl-6">
                    <p className="label">Total out</p>
                    <Money value={totalExpense} className="mt-1 block font-display text-4xl font-extrabold tracking-tighter text-expense sm:text-5xl" />
                    <p className="mono mt-1 text-xs text-mute">
                        {expense.length} {expense.length === 1 ? 'entry' : 'entries'}
                    </p>
                </div>
            </header>

            <Reveal className="mt-14">
                <TransactionList transactions={transactions} onEdit={setEditing} />
            </Reveal>

            <AnimatePresence>
                {editing && <EditTransactionModal key={editing.id} transaction={editing} onClose={() => setEditing(null)} />}
            </AnimatePresence>
        </>
    );
}

export default Expenses;
