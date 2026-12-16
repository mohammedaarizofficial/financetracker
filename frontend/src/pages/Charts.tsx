import DashboardChart from "../../components/DashboardChart";
import {  useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import ExpenseByCategoryChart from "../../components/ExpenseByCategoryChart";
import { useSidebar } from "../context/SidebarContext";
import Sidebar from "../../components/Sidebar";


function Charts(){
    const finance = useContext(FinanceContext);
    const income = finance?.incomes??[];
    const expense = finance?.expenses??[];
    const totalIncome = income.reduce((sum, income)=>sum+income.amount,0);
    const totalExpense = expense.reduce((sum, expense)=>sum+expense.amount,0);
    console.log(totalExpense, totalIncome);
    const { isCollapsed } = useSidebar();
    return(
        <div className="min-h-screen bg-page">
            <Sidebar />
            <main className={`p-4 md:p-8 ${isCollapsed ? 'md:ml-16' : 'md:ml-60'}`}>
                <div className="enter mx-auto max-w-[1440px]">
                    <h1 className="mb-8 text-[28px] font-medium leading-8">Charts</h1>
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                        <DashboardChart />
                        <ExpenseByCategoryChart />
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Charts;