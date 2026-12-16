import { X } from 'lucide-react';
import {useState,useContext} from 'react';

import { FinanceContext } from '../src/context/FinanceContext';

interface ExperseFormProps{
    setExpenseModalOpen:React.Dispatch<React.SetStateAction<boolean>>;
}
function ExpenseForm({setExpenseModalOpen}:ExperseFormProps){
    const finance = useContext(FinanceContext)
    const [category, setCategory]= useState<string>('');
    const [amount, setAmount]=useState<string>('');
    const [date, setDate]=useState<string>('');
    const API_URL = import.meta.env.VITE_API_URL;

    const handleSubmit =async(e:React.FormEvent)=>{
        e.preventDefault();
        const token = localStorage.getItem('token');
        try{
            const data = await fetch(`${API_URL}/expense`,{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json",
                        Authorization:`Bearer ${token}`
                    },
                    body:JSON.stringify({
                        category:category,
                        amount:Number(amount),
                        date:new Date(date)
                    })
                }
            )
            const newExpense = await data.json();
            finance?.setExpenses(prev=>[...prev,newExpense]);
            setCategory('');
            setAmount('');
            setDate('');
            setExpenseModalOpen(false);
            finance?.fetchFinancialData();
        }catch(err){
            console.log(err);
        }
    }
    return (
        <div className="modal-wrap">
            {/* Backdrop */}
            <div
                className="modal-scrim"
                onClick={() => setExpenseModalOpen(false)}
            ></div>

            {/* Modal */}
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className="modal-head">
                    <h3 className="text-[15px] font-medium">Add expense</h3>
                    <button
                        type="button"
                        className="icon-btn" aria-label="Close"
                        onClick={() => setExpenseModalOpen(false)}
                    >
                        <X size={18} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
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
                            className="btn btn-primary !h-10 w-full"
                            type="submit"
                        >
                            Add expense
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ExpenseForm;