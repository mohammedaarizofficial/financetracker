import { useContext, useEffect, useState } from 'react';
import { FinanceContext } from '../src/context/FinanceContext';

interface DeleteProps {
    id: string;
    type: string;
}

function DeleteTransaction({ id, type }: DeleteProps) {
    const API_URL = import.meta.env.VITE_API_URL;
    const finance = useContext(FinanceContext);
    const [armed, setArmed] = useState<boolean>(false);

    // A first click only arms the button; it disarms itself if ignored.
    useEffect(() => {
        if (!armed) return;
        const timer = setTimeout(() => setArmed(false), 3000);
        return () => clearTimeout(timer);
    }, [armed]);

    const handleDelete = async () => {
        if (!armed) {
            setArmed(true);
            return;
        }
        const token = localStorage.getItem('token');
        const data = await fetch(type === 'expense' ? `${API_URL}/expense/${id}` : `${API_URL}/income/${id}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        console.log(data);
        if (type === 'expense') {
            finance?.setExpenses((prev) => prev.filter((expenses) => expenses.id !== id));
        } else {
            finance?.setIncomes((prev) => prev.filter((incomes) => incomes.id != id));
        }
    };

    return (
        <button
            type="button"
            onClick={handleDelete}
            className={`mono text-xs font-medium uppercase tracking-wider transition-colors ${
                armed ? 'bg-expense px-1.5 py-0.5 text-bone' : 'link-line text-expense'
            }`}
        >
            {armed ? 'Sure?' : 'Delete'}
        </button>
    );
}

export default DeleteTransaction;
