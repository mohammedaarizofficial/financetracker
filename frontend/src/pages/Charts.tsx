import { useContext } from 'react';
import DashboardChart from '../../components/DashboardChart';
import CategoryBars from '../../components/CategoryBars';
import Loader from '../../components/Loader';
import Reveal from '../../components/Reveal';
import SectionHead from '../../components/SectionHead';
import { FinanceContext } from '../context/FinanceContext';

function Charts() {
    const finance = useContext(FinanceContext);

    if (finance?.loading) {
        return <Loader />;
    }

    return (
        <>
            <header>
                <p className="label">Analytics</p>
                <h1 className="mt-3 text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.9]">How it moves.</h1>
            </header>

            <Reveal className="mt-16">
                <SectionHead index="01" title="Income against expense" aside="Running totals" />
                <div className="border-y border-rule py-4">
                    <DashboardChart />
                </div>
            </Reveal>

            <Reveal className="mt-20 max-w-3xl">
                <SectionHead index="02" title="Where it went" aside="By category" />
                <CategoryBars />
            </Reveal>
        </>
    );
}

export default Charts;
