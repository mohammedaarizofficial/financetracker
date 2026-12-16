import { ArrowRight } from 'lucide-react';

interface SubmitButtonProps {
    busy: boolean;
    idle: string;
    working: string;
    tone?: 'ink' | 'income' | 'expense';
}

const fills = {
    ink: 'bg-ink after:bg-expense',
    income: 'bg-income after:bg-ink',
    expense: 'bg-expense after:bg-ink',
};

function SubmitButton({ busy, idle, working, tone = 'ink' }: SubmitButtonProps) {
    return (
        <button
            type="submit"
            disabled={busy}
            className={`group relative flex h-14 w-full items-center justify-between overflow-hidden px-6 text-bone transition-opacity after:absolute after:inset-0 after:origin-left after:scale-x-0 after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 disabled:opacity-70 ${fills[tone]}`}
        >
            <span className="relative z-10 font-display text-lg font-bold tracking-tight">{busy ? working : idle}</span>
            <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
        </button>
    );
}

export default SubmitButton;
