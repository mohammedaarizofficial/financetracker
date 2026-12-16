import NumberFlow from '@number-flow/react';

interface MoneyProps {
    value: number;
    className?: string;
}

function Money({ value, className }: MoneyProps) {
    return (
        <NumberFlow
            value={value}
            locales="en-IN"
            format={{ style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 }}
            transformTiming={{ duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            spinTiming={{ duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
            className={className}
        />
    );
}

export default Money;
