import { useState, useContext } from 'react';
import { FinanceContext } from '../src/context/FinanceContext';
import Modal from './Modal';
import Field from './Field';
import SubmitButton from './SubmitButton';

interface IncomeFormProps {
    setIncomeModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

function IncomeForm({ setIncomeModalOpen }: IncomeFormProps) {
    const finance = useContext(FinanceContext);
    const [source, setSource] = useState<string>('');
    const [amount, setAmount] = useState<string>('');
    const [date, setDate] = useState<string>('');
    const [saving, setSaving] = useState<boolean>(false);
    const API_URL = import.meta.env.VITE_API_URL;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        setSaving(true);
        try {
            const data = await fetch(`${API_URL}/income`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    source: source,
                    amount: Number(amount),
                    date: new Date(date),
                }),
            });
            console.log(data);
            setIncomeModalOpen(false);
            finance?.fetchFinancialData();
        } catch (err) {
            console.log(err);
            setSaving(false);
        }
    };

    return (
        <Modal
            title="Add income"
            subtitle="Record money that came in."
            accent="income"
            onClose={() => setIncomeModalOpen(false)}
        >
            <form onSubmit={handleSubmit} className="space-y-7">
                <Field
                    id="income-source"
                    label="Source"
                    type="text"
                    placeholder="Salary, freelance, gift…"
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    autoFocus
                    required
                />
                <Field
                    id="income-amount"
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
                    id="income-date"
                    label="Date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                />
                <SubmitButton busy={saving} idle="Add income" working="Saving…" tone="income" />
            </form>
        </Modal>
    );
}

export default IncomeForm;
