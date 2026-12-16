import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext.tsx';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { FinanceContext } from '../context/FinanceContext.tsx';
import DashboardChart from '../../components/DashboardChart.tsx';
import CategoryBars from '../../components/CategoryBars.tsx';
import TransactionList from '../../components/TransactionList.tsx';
import EditTransactionModal from '../../components/EditTransactionModal.tsx';
import type { EditableTransaction } from '../../components/EditTransactionModal.tsx';
import RollingMoney from '../../components/RollingMoney.tsx';
import Reveal from '../../components/Reveal.tsx';
import SectionHead from '../../components/SectionHead.tsx';
import Loader from '../../components/Loader.tsx';
import { greeting } from '../lib/utils';

type userData = {
    username: string;
};

// Survives tab switches, so returning to the dashboard does not show the loader again.
let cachedUser: { token: string; data: userData } | null = null;

function Dashboard() {
    const [data, setData] = useState<userData | null>(() =>
        cachedUser && cachedUser.token === localStorage.getItem('token') ? cachedUser.data : null
    );
    const auth = useContext(AuthContext);
    const finance = useContext(FinanceContext);
    const income = Array.isArray(finance?.incomes) ? finance.incomes : [];
    const expense = Array.isArray(finance?.expenses) ? finance.expenses : [];
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const [editing, setEditing] = useState<EditableTransaction | null>(null);
    const totalIncome = income.reduce((sum, income) => sum + income.amount, 0);
    const totalExpense = expense.reduce((sum, expense) => sum + expense.amount, 0);
    const balance = totalIncome - totalExpense;
    const [loading, setLoading] = useState<boolean>(() => !data);
    const API_URL = import.meta.env.VITE_API_URL;

    // Share of the money that came in which has gone back out.
    const spentShare = totalIncome > 0 ? Math.min((totalExpense / totalIncome) * 100, 100) : totalExpense > 0 ? 100 : 0;

    const fetchWithRetry = async (url: string, options: RequestInit, retries = 5, delay = 2000): Promise<Response> => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await fetch(url, options);

                // If server is waking up (404/500), retry
                if (response.status === 401 || response.status === 404 || response.status >= 500) {
                    throw new Error('Server waking up...');
                }

                return response;
            } catch (error) {
                if (i === retries - 1) throw error;

                await new Promise((res) => setTimeout(res, delay));
            }
        }

        throw new Error('Failed after retries');
    };

    const transactions = [
        ...income.map((i) => ({
            id: i.id,
            type: 'income' as const,
            description: i.source,
            category: 'Income',
            amount: i.amount,
            date: i.date,
        })),
        ...expense.map((e) => ({
            id: e.id,
            type: 'expense' as const,
            description: e.category,
            category: 'Expense',
            amount: e.amount,
            date: e.date,
        })),
    ];

    useEffect(() => {
        const initializeDashboard = async () => {
            try {
                if (!token) {
                    navigate('/');
                    return;
                }

                auth?.login();

                // Fetch user dashboard data
                const response = await fetchWithRetry(`${API_URL}/users/dashboard-data`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (response.status === 401) {
                    auth?.logout();
                    navigate('/');
                    return;
                }

                const credentials = await response.json();
                setData(credentials);
                if (response.ok) cachedUser = { token, data: credentials };

                // Fetch finance data from context
                await finance?.fetchFinancialData();
            } catch (err) {
                console.log(err);
            } finally {
                setLoading(false);
            }
        };

        initializeDashboard();
    }, [token]);

    if (loading || finance?.loading) {
        return <Loader />;
    }

    const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

    return (
        <>
            <section className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
                <div className="lg:col-span-8">
                    <motion.p
                        className="label"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        {today}
                    </motion.p>
                    <motion.h1
                        className="mt-3 text-2xl font-bold sm:text-3xl"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15, duration: 0.6 }}
                    >
                        {greeting()}
                        {data?.username ? `, ${data.username}.` : '.'}
                    </motion.h1>

                    <p className="label mt-10">Balance</p>
                    <RollingMoney entries={income.length + expense.length}
                        value={balance}
                        className={`block font-display text-[clamp(3.5rem,11vw,9.5rem)] font-extrabold leading-[0.9] tracking-tighter ${
                            balance < 0 ? 'text-expense' : ''
                        }`}
                    />

                    <div className="mt-10 max-w-2xl">
                        <div className="relative h-5 bg-ink/10">
                            <motion.div
                                className="absolute inset-y-0 left-0 origin-left bg-expense"
                                style={{ width: `${spentShare}%` }}
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            />
                            <div
                                className="absolute inset-0"
                                style={{
                                    backgroundImage: 'repeating-linear-gradient(90deg, transparent 0, transparent calc(10% - 1.5px), #ece8df calc(10% - 1.5px), #ece8df 10%)',
                                }}
                            />
                        </div>
                        <p className="mt-3 text-sm text-mute">
                            <span className="mono font-medium text-ink">{spentShare.toFixed(0)}%</span> of everything that came in has gone back out.
                        </p>
                    </div>
                </div>

                <div className="grid content-start gap-0 lg:col-span-4 lg:border-l-[1.5px] lg:border-ink lg:pl-12">
                    <motion.div
                        className="border-t-[1.5px] border-ink py-6 lg:border-t-0 lg:pt-0"
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <p className="label">Money in</p>
                        <RollingMoney entries={income.length + expense.length} value={totalIncome} className="mt-2 block font-display text-4xl font-extrabold tracking-tighter text-income sm:text-5xl" />
                        <p className="mono mt-2 text-xs text-mute">
                            {income.length} {income.length === 1 ? 'entry' : 'entries'}
                        </p>
                    </motion.div>
                    <motion.div
                        className="border-t-[1.5px] border-ink py-6"
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.42, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <p className="label">Money out</p>
                        <RollingMoney entries={income.length + expense.length} value={totalExpense} className="mt-2 block font-display text-4xl font-extrabold tracking-tighter text-expense sm:text-5xl" />
                        <p className="mono mt-2 text-xs text-mute">
                            {expense.length} {expense.length === 1 ? 'entry' : 'entries'}
                        </p>
                    </motion.div>
                </div>
            </section>

            <Reveal className="mt-24">
                <SectionHead index="01" title="Income against expense" aside="Running totals" />
                <div className="border-y border-rule py-4">
                    <DashboardChart />
                </div>
            </Reveal>

            <div className="mt-24 grid gap-x-14 gap-y-20 lg:grid-cols-12">
                <Reveal className="lg:col-span-7">
                    <SectionHead index="02" title="The ledger" aside={`${transactions.length} entries`} />
                    <TransactionList transactions={transactions} onEdit={setEditing} />
                </Reveal>
                <Reveal className="lg:col-span-5" delay={0.1}>
                    <SectionHead index="03" title="Where it went" aside="By category" />
                    <CategoryBars />
                </Reveal>
            </div>

            <AnimatePresence>
                {editing && <EditTransactionModal key={editing.id} transaction={editing} onClose={() => setEditing(null)} />}
            </AnimatePresence>
        </>
    );
}

export default Dashboard;
