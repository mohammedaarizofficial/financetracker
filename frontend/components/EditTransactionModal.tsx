import { useContext, useState } from 'react';
import { FinanceContext } from '../src/context/FinanceContext';
import { toDateInput } from '../src/lib/utils';
import Modal from './Modal';
import Field from './Field';
import SubmitButton from './SubmitButton';

export interface EditableTransaction {
    id: string;
    type: 'income' | 'expense';
    label: string;
    amount: number;
    date: Date | string;
}

interface EditTransactionModalProps {
    transaction: EditableTransaction;
    onClose: () => void;
}

function EditTransactionModal({ transaction, onClose }: EditTransactionModalProps) {
    const finance = useContext(FinanceContext);
    const isIncome = transaction.type === 'income';
    const [label, setLabel] = useState<string>(transaction.label);
    const [amount, setAmount] = useState<string>(String(transaction.amount));
    const [date, setDate] = useState<string>(toDateInput(transaction.date));
    const [saving, setSaving] = useState<boolean>(false);
    const API_URL = import.meta.env.VITE_API_URL;

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        setSaving(true);
        try {
            if (isIncome) {
                const data = await fetch(`${API_URL}/income/${transaction.id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        source: label,
                        amount: Number(amount),
                        date: new Date(date),
                    }),
                });
                const updatedIncome = await data.json();
                finance?.setIncomes((prev) => prev.map((item) => (item.id === updatedIncome.id ? updatedIncome : item)));
            } else {
                const response = await fetch(`${API_URL}/expense/${transaction.id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        category: label,
                        amount: Number(amount),
                        date: new Date(date),
                    }),
                });
                const updatedExpense = await response.json();
                finance?.setExpenses((prev) => prev.map((item) => (item.id === updatedExpense.id ? updatedExpense : item)));
            }
            onClose();
        } catch (err) {
            console.log(err);
            setSaving(false);
        }
    };

    return (
        <Modal
            title={isIncome ? 'Edit income' : 'Edit expense'}
            subtitle="Change anything, then save."
            accent={isIncome ? 'income' : 'expense'}
            onClose={onClose}
        >
            <form onSubmit={handleUpdate} className="space-y-7">
                <Field
                    id="edit-label"
                    label={isIncome ? 'Source' : 'Category'}
                    type="text"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    autoFocus
                    required
                />
                <Field
                    id="edit-amount"
                    label="Amount (₹)"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="any"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                />
                <Field
                    id="edit-date"
                    label="Date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                />
                <SubmitButton busy={saving} idle="Save changes" working="Saving…" tone="ink" />
            </form>
        </Modal>
    );
}

export default EditTransactionModal;
