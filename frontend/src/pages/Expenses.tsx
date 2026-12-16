import { X } from 'lucide-react';

import { useState,useContext,useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import { FinanceContext } from "../context/FinanceContext.tsx";
import { formatCurrency, formatDate } from "../lib/utils";
import { useSidebar } from "../context/SidebarContext";

function Expenses(){
    const finance = useContext(FinanceContext);
    const expense = finance?.expenses??[];
    const [isModalOpen, setIsModalOpen] =useState<boolean>(false);
    const [selectedId, setSelectedId] = useState<string>('');
    const [category, setCategory] = useState<string>('');
    const [amount, setAmount] = useState<string>('');
    const [date, setDate] = useState<string>('');
    const totalExpense = expense.reduce((sum, num)=> sum+num.amount,0);
    const API_URL = import.meta.env.VITE_API_URL;

    console.log(setSelectedId);

    useEffect(() => {
        finance?.fetchFinancialData();
        // Fetch once on mount. Calling this during render loops forever,
        // because the fetch updates the context and re-renders this page.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();   // ✅ THIS is where preventDefault goes

        const token = localStorage.getItem("token");

        const response = await fetch(
            `${API_URL}/expense/${selectedId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    category,
                    amount: Number(amount),
                    date: new Date(date)
                })
            }
        );

        const updatedExpense = await response.json();

        finance?.setExpenses(prev =>
            prev.map(item =>
                item.id === updatedExpense.id ? updatedExpense : item
            )
        );

        setIsModalOpen(false);
    };

    const { isCollapsed } = useSidebar();
    return(
        <>
        <div className="min-h-screen bg-page">
            <Sidebar />
            <main className={`p-4 md:p-8 ${isCollapsed ? 'md:ml-16' : 'md:ml-60'}`}>
                <div className="enter mx-auto max-w-[1440px]">
                    <h1 className="mb-8 text-[28px] font-medium leading-8">Expenses</h1>

                    <div className="panel">
                        <div className="grid grid-cols-[88px_minmax(0,1fr)_auto] gap-x-3 border-b border-line px-4 py-3 text-xs text-fg-3 sm:grid-cols-[104px_minmax(0,1fr)_auto] sm:gap-x-4 sm:px-5">
                            <span>Date</span>
                            <span>Category</span>
                            <span className="text-right">Amount</span>
                        </div>

                        {expense.length === 0 && (
                            <p className="px-5 py-12 text-center text-sm text-fg-3">
                                {finance?.loading ? 'Loading expenses' : 'No expenses yet'}
                            </p>
                        )}

                        <div className="divide-y divide-line">
                            {expense.map((details,index)=>(
                                <div key={index} className="grid min-h-11 grid-cols-[88px_minmax(0,1fr)_auto] items-center gap-x-3 px-4 sm:grid-cols-[104px_minmax(0,1fr)_auto] sm:gap-x-4 sm:px-5">
                                    <span className="flex items-center self-stretch border-r border-line font-mono text-[11px] text-fg-3 sm:text-xs">{formatDate(details.date)}</span>
                                    <span className="truncate text-sm text-fg">{details.category}</span>
                                    <span className="text-right font-mono text-[13px] tabular-nums text-fg">{formatCurrency(details.amount)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-line px-4 py-5 sm:px-5">
                            <h2 className="text-sm text-fg-2">Total expenses</h2>
                            <p className="font-mono text-2xl font-medium tabular-nums">{formatCurrency(totalExpense)}</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>

        {isModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
                <div className="modal">
                    <div className="modal-head">
                        <h3 className="text-[15px] font-medium">Edit expense</h3>
                        <button
                            type="button"
                            className="icon-btn" aria-label="Close"
                            onClick={() => setIsModalOpen(false)}
                        >
                            <X size={18} strokeWidth={1.5} />
                        </button>
                    </div>

                    <div className="p-6">
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div>
                                <label className="field-label">Category</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Rent"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="field-label">Amount</label>
                                <input
                                    type="number"
                                    className="input"
                                    placeholder="0.00"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="field-label">Date</label>
                                <input
                                    type="date"
                                    className="input"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </div>
                            
                            <button
                                type="submit"
                                className="btn btn-primary !h-10 w-full"
                            >
                                Save changes
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        )}
        </>
    )
}

export default Expenses;