import { AnimatePresence, motion } from 'motion/react';
import DeleteTransaction from './DeleteTransaction';
import UpdateTransaction from './UpdateTransaction';
import type { EditableTransaction } from './EditTransactionModal';
import { formatCurrency } from '../src/lib/utils';

interface Transaction {
    id: string;
    type: 'income' | 'expense';
    description: string;
    category: string;
    amount: number;
    date: Date;
}

interface TransactionListProps {
    transactions: Transaction[];
    onEdit: (transaction: EditableTransaction) => void;
}

function shortDate(value: Date | string): string {
    return new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' });
}

function TransactionList({ transactions, onEdit }: TransactionListProps) {
    const sorted = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    if (sorted.length === 0) {
        return (
            <div className="border-t-[1.5px] border-ink py-16">
                <p className="font-display text-4xl font-extrabold tracking-tighter">Nothing written down yet.</p>
                <p className="mt-3 max-w-sm text-mute">Use “+ Income” or “− Expense” at the top to make the first entry.</p>
            </div>
        );
    }

    return (
        <ul className="max-h-[560px] overflow-y-auto border-t-[1.5px] border-ink pr-1" data-lenis-prevent>
            <AnimatePresence initial={false}>
                {sorted.map((t) => (
                    <motion.li
                        key={`${t.type}-${t.id}`}
                        layout="position"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.3 }}
                        className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-x-4 border-b border-rule bg-gradient-to-r from-marker to-marker bg-no-repeat py-4 transition-[background-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [background-size:0%_100%] hover:[background-size:100%_100%] sm:grid-cols-[6rem_1fr_auto_7rem]"
                    >
                        <span className="mono pl-2 text-xs uppercase text-mute group-hover:text-ink">{shortDate(t.date)}</span>

                        <div className="min-w-0">
                            <p className="truncate font-display text-xl font-bold tracking-tight">{t.description}</p>
                            <p className="label mt-0.5 group-hover:!text-ink/70">{t.type === 'income' ? 'Income' : 'Expense'}</p>
                        </div>

                        <span className={`mono pr-2 text-right text-base font-semibold ${t.type === 'income' ? 'text-income' : 'text-expense'}`}>
                            {t.type === 'income' ? '+' : '−'}
                            {formatCurrency(t.amount)}
                        </span>

                        <div className="col-span-3 mt-2 flex items-center justify-end gap-5 pr-2 sm:col-span-1 sm:mt-0 sm:opacity-0 sm:transition-opacity sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
                            <UpdateTransaction
                                onEdit={() =>
                                    onEdit({
                                        id: t.id,
                                        type: t.type,
                                        label: t.description,
                                        amount: t.amount,
                                        date: t.date,
                                    })
                                }
                            />
                            <DeleteTransaction id={t.id} type={t.type} />
                        </div>
                    </motion.li>
                ))}
            </AnimatePresence>
        </ul>
    );
}

export default TransactionList;
