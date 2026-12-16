import { Trash2 } from "lucide-react";
import { useContext } from "react";
import { FinanceContext } from "../src/context/FinanceContext";

interface ExpenseProps{
    id:string,
    type:string
}


function DeleteTransaction({id,type}:ExpenseProps){
    const API_URL = import.meta.env.VITE_API_URL;
    const finance = useContext(FinanceContext);
    const handleDelete = async()=>{
        const token = localStorage.getItem("token");
        const data = await fetch(type==="expense"?`${API_URL}/expense/${id}`:`${API_URL}/income/${id}`,{
            method:"DELETE",
            headers:{
                Authorization:`Bearer ${token}`
            }
        });
        console.log(data);
        if(type==="expense"){
            finance?.setExpenses(prev=>prev.filter(expenses=>expenses.id !== id))  
        }else{
            finance?.setIncomes(prev=>prev.filter(incomes => incomes.id != id));
        }
    }
    return(
        <button
            type="button"
            className="icon-btn hover:!text-negative"
            aria-label="Delete transaction"
            onClick={handleDelete}
        >
            <Trash2 size={16} strokeWidth={1.5} />
        </button>
    )
}

export default DeleteTransaction;