import { useContext, useState } from 'react';
import { NavLink, useLocation, useNavigate, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X } from 'lucide-react';
import { AuthContext } from '../src/context/AuthContext';
import { useSmoothScroll } from './useSmoothScroll';
import Logo from './Logo';
import IncomeForm from './IncomeForm';
import ExpenseForm from './ExpenseForm';

const links = [
    { to: '/dashboard', label: 'Overview' },
    { to: '/expenses', label: 'Expenses' },
    { to: '/charts', label: 'Analytics' },
];

function AppShell() {
    useSmoothScroll();
    const outlet = useOutlet();
    const location = useLocation();
    const navigate = useNavigate();
    const auth = useContext(AuthContext);
    const [incomeOpen, setIncomeOpen] = useState<boolean>(false);
    const [expenseOpen, setExpenseOpen] = useState<boolean>(false);
    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        auth?.logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-bone">
            <header className="sticky top-0 z-40 border-b-[1.5px] border-ink bg-bone/90 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8">
                    <NavLink to="/dashboard" aria-label="Overview">
                        <Logo />
                    </NavLink>

                    <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
                        {links.map(({ to, label }) => (
                            <NavLink key={to} to={to} className="relative py-1 text-[0.95rem] font-semibold">
                                {({ isActive }) => (
                                    <>
                                        <span className={isActive ? 'text-ink' : 'text-mute transition-colors hover:text-ink'}>{label}</span>
                                        {isActive && (
                                            <motion.span
                                                layoutId="nav-mark"
                                                className="absolute -bottom-[1.1rem] left-0 right-0 h-[3px] bg-expense"
                                                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                                            />
                                        )}
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-3 md:flex">
                        <button
                            type="button"
                            onClick={() => setIncomeOpen(true)}
                            className="h-10 border-[1.5px] border-ink px-4 text-sm font-semibold transition-colors hover:bg-income hover:text-bone hover:border-income"
                        >
                            + Income
                        </button>
                        <button
                            type="button"
                            onClick={() => setExpenseOpen(true)}
                            className="h-10 border-[1.5px] border-ink px-4 text-sm font-semibold transition-colors hover:bg-expense hover:text-bone hover:border-expense"
                        >
                            − Expense
                        </button>
                        <button type="button" onClick={handleLogout} className="link-line ml-2 text-sm font-medium text-mute hover:text-ink">
                            Log out
                        </button>
                    </div>

                    <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
                        <Dialog.Trigger
                            aria-label="Open menu"
                            className="flex h-10 w-10 items-center justify-center md:hidden"
                        >
                            <Menu className="h-6 w-6" />
                        </Dialog.Trigger>
                        <Dialog.Portal>
                            <Dialog.Overlay className="fixed inset-0 z-[100] bg-ink/40" />
                            <Dialog.Content className="fixed inset-x-0 top-0 z-[101] bg-ink p-6 text-bone">
                                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                                <Dialog.Description className="sr-only">Navigate between pages and add records</Dialog.Description>
                                <div className="flex items-center justify-between">
                                    <Logo inverted />
                                    <Dialog.Close aria-label="Close menu" className="flex h-10 w-10 items-center justify-center">
                                        <X className="h-6 w-6" />
                                    </Dialog.Close>
                                </div>
                                <nav className="mt-10 flex flex-col" aria-label="Main">
                                    {links.map(({ to, label }) => (
                                        <NavLink
                                            key={to}
                                            to={to}
                                            onClick={() => setMenuOpen(false)}
                                            className={({ isActive }) =>
                                                `border-t border-bone/15 py-4 font-display text-4xl font-extrabold tracking-tighter ${isActive ? 'text-expense' : ''}`
                                            }
                                        >
                                            {label}
                                        </NavLink>
                                    ))}
                                </nav>
                                <div className="mt-6 grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMenuOpen(false);
                                            setIncomeOpen(true);
                                        }}
                                        className="h-12 bg-income font-semibold"
                                    >
                                        + Income
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMenuOpen(false);
                                            setExpenseOpen(true);
                                        }}
                                        className="h-12 bg-expense font-semibold"
                                    >
                                        − Expense
                                    </button>
                                </div>
                                <button type="button" onClick={handleLogout} className="mt-6 pb-2 text-sm text-bone/60">
                                    Log out
                                </button>
                            </Dialog.Content>
                        </Dialog.Portal>
                    </Dialog.Root>
                </div>
            </header>

            <main className="mx-auto max-w-[1400px] px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {outlet}
                    </motion.div>
                </AnimatePresence>
            </main>

            <AnimatePresence>{incomeOpen && <IncomeForm setIncomeModalOpen={setIncomeOpen} />}</AnimatePresence>
            <AnimatePresence>{expenseOpen && <ExpenseForm setExpenseModalOpen={setExpenseOpen} />}</AnimatePresence>
        </div>
    );
}

export default AppShell;
