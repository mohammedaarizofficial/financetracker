import { X } from 'lucide-react';
import { useEffect,useState,useContext } from 'react';
import { AuthContext } from '../context/AuthContext.tsx';
import { useNavigate } from 'react-router-dom';
import { FinanceContext } from '../context/FinanceContext.tsx';
import Sidebar from "../../components/Sidebar.tsx";
import DashboardChart from '../../components/DashboardChart.tsx';
import ExpenseByCategoryChart from '../../components/ExpenseByCategoryChart.tsx';
import TransactionList from '../../components/TransactionList.tsx';
import { formatCurrency } from '../lib/utils';
import { useSidebar } from '../context/SidebarContext';
import Loader from '../../components/Loader.tsx';

type userData = {
    username:string,
}

function Dashboard(){
    const[data, setData] = useState<userData|null>(null);
    const auth = useContext(AuthContext);
    const finance = useContext(FinanceContext);
    const income = Array.isArray(finance?.incomes)
    ? finance.incomes
    : [];

    const expense = Array.isArray(finance?.expenses)
    ? finance.expenses
    : [];
        const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const { isCollapsed } = useSidebar();
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [source, setSource] = useState<string>('');
    const [amount, setAmount]= useState<string>('');
    const [date, setDate] = useState<string>('');
    const [selectedId, setSelectedId]=useState<string>('');
    const totalIncome = income.reduce((sum, income)=> sum + income.amount,0);
    const totalExpense = expense.reduce((sum, expense)=> sum + expense.amount,0);
    const balance = totalIncome - totalExpense;
    const [transactionType, setTransactionType] = useState<string>('');
    const [category, setCategory]= useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);
    const API_URL = import.meta.env.VITE_API_URL;

    const fetchWithRetry = async (
        url: string,
        options: RequestInit,
        retries = 5,
        delay = 2000
        ): Promise<Response> => {
        for (let i = 0; i < retries; i++) {
            try {
            const response = await fetch(url, options);

            // If server is waking up (404/500), retry
            if (
                response.status === 401 ||
                response.status === 404 ||
                response.status >= 500
            ) {
                throw new Error("Server waking up...");
            }

            return response;

            } catch (error) {
            if (i === retries - 1) throw error;

            await new Promise(res => setTimeout(res, delay));
            }
        }

        throw new Error("Failed after retries");
    };

    const transactions = [
        ...income.map(i => ({
            id: i.id,
            type: "income" as const,
            description: i.source,
            category: "Income",
            amount: i.amount,
            date: i.date
        })),
        ...expense.map(e => ({
            id: e.id,
            type: "expense" as const,
            description: e.category,
            category: "Expense",
            amount: e.amount,
            date: e.date
        }))
    ];

    useEffect(() => {
    const initializeDashboard = async () => {
        try {
            if (!token) {
                navigate("/");
                return;
            }

            auth?.login();

            // Fetch user dashboard data
            const response = await fetchWithRetry(`${API_URL}/users/dashboard-data`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.status === 401) {
                auth?.logout();
                navigate("/");
                return;
            }

            const credentials = await response.json();
            setData(credentials);

            // Fetch finance data from context
            await finance?.fetchFinancialData();

        } catch (err) {
            console.log(err);
        } finally {
            // Give small delay to avoid flash
            setTimeout(() => {
                setLoading(false);
            }, 800);
        }
    };

    initializeDashboard();
}, [token]);

    const handleUpdate = async(e:React.FormEvent)=>{
        e.preventDefault();
        try{
            if(transactionType==='income'){
                const data = await fetch(`${API_URL}/income/${selectedId}`,{
                    method:"PUT",
                    headers:{
                        'Content-Type':'application/json',
                        Authorization:`Bearer ${token}`
                    },
                    body:JSON.stringify(
                        {
                            source,
                            amount:Number(amount),
                            date:new Date(date)
                        }
                    )
                })
                const updatedIncome= await data.json();
                finance?.setIncomes((prev)=>prev.map((item)=>item.id===updatedIncome.id?updatedIncome:item));
                setSource('');
            }else{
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

                const updatedExpense= await response.json();
                finance?.setExpenses(prev =>prev.map((item) =>item.id === updatedExpense.id ? updatedExpense : item));
                setCategory('');
            }
            setIsModalOpen(false);
            setAmount('');
            setDate('');
        }catch(err){
            console.log(err);
        }
    }

    if (loading || finance?.loading) {
        return <Loader />;
    }

    return(
        <>
        <div className="min-h-screen bg-page">
            <Sidebar />

            <main className={`p-4 md:p-8 ${isCollapsed ? 'md:ml-16' : 'md:ml-60'}`}>
                <div className="enter mx-auto max-w-[1440px] space-y-6">
                    <header className="flex flex-wrap items-baseline justify-between gap-2 pb-2">
                        <h1 className="text-[28px] font-medium leading-8">Overview</h1>
                        <p className="font-mono text-xs text-fg-3">
                            {data?.username && `${data.username} · `}{transactions.length} {transactions.length === 1 ? 'transaction' : 'transactions'}
                        </p>
                    </header>

                    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
                        {[
                            { label: 'Total income', value: totalIncome },
                            { label: 'Total expenses', value: totalExpense },
                            { label: 'Balance', value: balance },
                        ].map(({ label, value }) => (
                            <div key={label} className="panel min-w-0 p-5">
                                <p className="text-[13px] leading-5 text-fg-2">{label}</p>
                                <p className={`mt-3 break-words font-mono text-2xl font-medium leading-none tabular-nums 2xl:text-[28px] ${value < 0 ? 'text-negative' : 'text-fg'}`}>
                                    {formatCurrency(value)}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                        <DashboardChart />
                        <ExpenseByCategoryChart />
                    </div>

                    <TransactionList transactions={transactions} setSelectedId={setSelectedId} setIsModalOpen={setIsModalOpen} setTransactionType={setTransactionType}/>
                </div>
            </main>
        </div>

            {isModalOpen && (
                <div className="modal-wrap">
                    <div className="modal-scrim" onClick={() => setIsModalOpen(false)}></div>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-head">
                            <h3 className="text-[15px] font-medium">Edit transaction</h3>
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
                                    <label className="field-label">
                                        {transactionType==="income"?"Source":"Category"}
                                    </label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder={transactionType==="income"?"Salary":"Rent"}
                                        value={transactionType=="income"?source:category}
                                        onChange={transactionType==="income"?(e) => setSource(e.target.value):(e)=>setCategory(e.target.value)}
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

export default Dashboard;