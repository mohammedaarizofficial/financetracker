import { useState, useContext } from 'react';
import { FinanceContext } from '../src/context/FinanceContext';
import Modal from './Modal';
import Field from './Field';
import SubmitButton from './SubmitButton';

interface ExpenseFormProps {
    setExpenseModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

function ExpenseForm({ setExpenseModalOpen }: ExpenseFormProps) {
    const finance = useContext(FinanceContext);
    const [category, setCategory] = useState<string>('');
    const [amount, setAmount] = useState<string>('');
    const [date, setDate] = useState<string>('');
    const [saving, setSaving] = useState<boolean>(false);
    const API_URL = import.meta.env.VITE_API_URL;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        setSaving(true);
        try {
            const data = await fetch(`${API_URL}/expense`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    category: category,
                    amount: Number(amount),
                    date: new Date(date),
                }),
            });
            const newExpense = await data.json();
            finance?.setExpenses((prev) => [...prev, newExpense]);
            setExpenseModalOpen(false);
            finance?.fetchFinancialData();
        } catch (err) {
            console.log(err);
            setSaving(false);
        }
    };

    return (
        <Modal
            title="Add expense"
            subtitle="Record money that went out."
            accent="expense"
            onClose={() => setExpenseModalOpen(false)}
        >
            <form onSubmit={handleSubmit} className="space-y-7">
                <Field
                    id="expense-category"
                    label="Category"
                    type="text"
                    placeholder="Groceries, rent, travel…"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    autoFocus
                    required
                />
                <Field
                    id="expense-amount"
                    label="Amount (₹)"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="any"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                />
                <Field
                    id="expense-date"
                    label="Date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                />
                <SubmitButton busy={saving} idle="Add expense" working="Saving…" tone="expense" />
            </form>
        </Modal>
    );
}

export default ExpenseForm;
