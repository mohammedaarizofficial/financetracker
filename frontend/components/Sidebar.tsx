import { useContext, useState } from 'react';
import { AuthContext } from '../src/context/AuthContext';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSidebar } from '../src/context/SidebarContext';
import {
    ChartLine, IndianRupee, LayoutDashboard, LogOut, Menu, Minus,
    PanelLeftClose, PanelLeftOpen, Plus, ReceiptText, X,
} from 'lucide-react';
import IncomeForm from './IncomeForm';
import ExpenseForm from './ExpenseForm';

const links = [
    { to: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
    { to: '/expenses', label: 'Expenses', Icon: ReceiptText },
    { to: '/charts', label: 'Charts', Icon: ChartLine },
];

function Sidebar(){
    const { isCollapsed, toggleSidebar } = useSidebar();
    const auth = useContext(AuthContext);
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [incomeModalOpen, setIncomeModalOpen] = useState(false);
    const [expenseModalOpen, setExpenseModalOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        auth?.logout();
        navigate('/');
    };

    // Collapsing only applies from md up; the mobile menu always shows labels
    const label = isCollapsed ? 'md:hidden' : '';
    const center = isCollapsed ? 'md:justify-center md:px-0' : '';

    return(
        <>
        <aside className={`sticky top-0 z-40 flex flex-col border-b border-line bg-side md:fixed md:inset-y-0 md:left-0 md:border-b-0 md:border-r ${isCollapsed ? 'md:w-16' : 'md:w-60'}`}>
            <div className={`flex h-14 items-center justify-between px-4 ${isCollapsed ? 'md:justify-center md:px-0' : ''}`}>
                <div className={`flex items-center gap-2.5 ${isCollapsed ? 'md:hidden' : ''}`}>
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-white">
                        <IndianRupee size={16} strokeWidth={1.75} />
                    </span>
                    <span className="text-base font-medium">Finance Tracker</span>
                </div>
                <button type="button" onClick={toggleSidebar} className="icon-btn !hidden md:!flex" aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
                    {isCollapsed ? <PanelLeftOpen size={18} strokeWidth={1.5} /> : <PanelLeftClose size={18} strokeWidth={1.5} />}
                </button>
                <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="icon-btn md:!hidden" aria-label="Menu" aria-expanded={mobileOpen}>
                    {mobileOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
                </button>
            </div>

            <div className={`${mobileOpen ? 'flex' : 'hidden'} flex-1 flex-col px-3 pb-3 md:flex`}>
                <div className="flex flex-col gap-2 pt-2">
                    <button type="button" className={`btn btn-primary ${center}`} onClick={() => setExpenseModalOpen(true)} title={isCollapsed ? 'Add expense' : undefined}>
                        <Minus size={16} strokeWidth={1.75} className="shrink-0" />
                        <span className={label}>Add expense</span>
                    </button>
                    <button type="button" className={`btn btn-secondary ${center}`} onClick={() => setIncomeModalOpen(true)} title={isCollapsed ? 'Add income' : undefined}>
                        <Plus size={16} strokeWidth={1.75} className="shrink-0" />
                        <span className={label}>Add income</span>
                    </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                    {links.map(({ to, label: text, Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            title={isCollapsed ? text : undefined}
                            onClick={() => setMobileOpen(false)}
                            className={({ isActive }) => `flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm transition-colors duration-150 ${center} ${isActive ? 'bg-raised text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]' : 'text-fg-2 hover:bg-card hover:text-fg'}`}
                        >
                            <Icon size={18} strokeWidth={1.5} className="shrink-0" />
                            <span className={label}>{text}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="mt-6 border-t border-line pt-3 md:mt-auto">
                    <button type="button" onClick={handleLogout} title={isCollapsed ? 'Log out' : undefined} className={`flex h-9 w-full items-center gap-2.5 rounded-lg px-3 text-sm text-fg-2 transition-colors duration-150 hover:bg-card hover:text-fg ${center}`}>
                        <LogOut size={18} strokeWidth={1.5} className="shrink-0" />
                        <span className={label}>Log out</span>
                    </button>
                </div>
            </div>
        </aside>

        {incomeModalOpen && <IncomeForm setIncomeModalOpen={setIncomeModalOpen} />}
        {expenseModalOpen && <ExpenseForm setExpenseModalOpen={setExpenseModalOpen} />}
        </>
    )
}

export default Sidebar;
