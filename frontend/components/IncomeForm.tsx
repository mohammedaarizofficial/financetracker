import { X } from 'lucide-react';
import {useState,useContext} from 'react';
import { FinanceContext } from '../src/context/FinanceContext';

interface IncomeFormProps{
    setIncomeModalOpen:React.Dispatch<React.SetStateAction<boolean>>;
}

function IncomeForm({setIncomeModalOpen}:IncomeFormProps){
    const finance = useContext(FinanceContext);
    const [source, setSource]= useState<string>('');
    const [amount, setAmount]=useState<string>('');
    const [date, setDate]=useState<string>('');
    const API_URL = import.meta.env.VITE_API_URL;

    const handleSubmit =async(e:React.FormEvent)=>{
        e.preventDefault();
        const token = localStorage.getItem('token');
        try{
            const data = await fetch(`${API_URL}/income`,{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json",
                        Authorization:`Bearer ${token}`
                    },
                    body:JSON.stringify({
                        source:source,
                        amount:Number(amount),
                        date:new Date(date)
                    })
                }
            )
            // const newIncome = await data.json();
            console.log(data);
            setIncomeModalOpen(false);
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
                onClick={() => setIncomeModalOpen(false)}
            ></div>

            {/* Modal */}
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                    {/* Header */}
                    <div className="modal-head">
                        <h3 className="text-[15px] font-medium">Add income</h3>
                        <button
                            type="button"
                            className="icon-btn" aria-label="Close"
                            onClick={() => setIncomeModalOpen(false)}
                        >
                            <X size={18} strokeWidth={1.5} />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="p-6">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="field-label">Source</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Salary"
                                    value={source}
                                    onChange={(e) => setSource(e.target.value)}
                                    required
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
                                    required
                                />
                            </div>

                            <div>
                                <label className="field-label">Date</label>
                                <input
                                    type="date"
                                    className="input"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary !h-10 w-full"
                            >
                                Add income
                            </button>
                        </form>
                    </div>
                </div>
        </div>
    )
}

export default IncomeForm;