import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import NumberFlow from '@number-flow/react';

interface RollingMoneyProps {
    value: number;
    className?: string;
    /** Total number of entries. When it goes up, the change came from adding one. */
    entries: number;
}

const TOTAL_MS = 800; // how long until the last place has landed
const SPIN_MS = 550; // how long each place spins for

const format = {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
} as const;

// One place: rolls 0 to 9, back round to 0, then on to its digit.
function Reel({ digit, delay }: { digit: number; delay: number }) {
    const steps = 10 + digit;
    const strip = useRef<HTMLSpanElement>(null);

    // Web Animations rather than motion: the AnimatePresence in AppShell has initial={false},
    // which switches off mount animations for motion components inside it.
    useLayoutEffect(() => {
        const animation = strip.current?.animate(
            [{ transform: "translateY(0)" }, { transform: `translateY(-${steps}em)` }],
            { duration: SPIN_MS, delay: delay * 1000, easing: "cubic-bezier(0.3, 0.6, 0.2, 1)", fill: "both" }
        );
        return () => animation?.cancel();
    }, [steps, delay]);
    return (
        <span className="relative inline-block [clip-path:inset(-0.08em_-0.1em)]">
            <span className="invisible">{digit}</span>
            <span ref={strip} className="absolute inset-x-0 top-0 flex flex-col items-center">
                {Array.from({ length: steps + 1 }, (_, i) => (
                    <span key={i} className="block h-[1em] leading-none">
                        {i % 10}
                    </span>
                ))}
            </span>
        </span>
    );
}

function SpinningMoney({ value, className, entries }: RollingMoneyProps) {
    // Adding an entry always rolls the digits upward, even when it lowers the balance.
    const [previousEntries, setPreviousEntries] = useState<number>(entries);
    const [added, setAdded] = useState<boolean>(false);
    if (entries !== previousEntries) {
        setPreviousEntries(entries);
        setAdded(entries > previousEntries);
    }

    const [spinning, setSpinning] = useState<boolean>(
        () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    useEffect(() => {
        if (!spinning) return;
        const timer = setTimeout(() => setSpinning(false), TOTAL_MS + 40);
        return () => clearTimeout(timer);
    }, [spinning]);

    const characters = [...new Intl.NumberFormat('en-IN', format).format(value)];
    const places = characters.filter((c) => /\d/.test(c)).length;
    const stagger = places > 1 ? (TOTAL_MS - SPIN_MS) / 1000 / (places - 1) : 0;
    let placesLeft = places;

    return (
        <span className={className}>
            <span className="relative inline-block">
                {/* Stays in place while the reels run, so nothing moves when it takes over. */}
                <NumberFlow
                    value={value}
                    locales="en-IN"
                    format={format}
                    style={{ opacity: spinning ? 0 : 1 }}
                    trend={added ? 1 : undefined}
                    transformTiming={{ duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
                    spinTiming={{ duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
                />
                {spinning && (
                    <span data-reels aria-hidden="true" className="absolute inset-0 flex items-center whitespace-pre leading-none">
                        {characters.map((character, i) =>
                            /\d/.test(character) ? (
                                <Reel key={i} digit={Number(character)} delay={--placesLeft * stagger} />
                            ) : (
                                <span key={i}>{character}</span>
                            )
                        )}
                    </span>
                )}
            </span>
        </span>
    );
}

// Spins when the page is opened or refreshed, and again when the browser tab is shown.
function RollingMoney(props: RollingMoneyProps) {
    const [run, setRun] = useState<number>(0);

    useEffect(() => {
        const onVisibilityChange = () => {
            if (document.visibilityState === 'visible') setRun((n) => n + 1);
        };
        document.addEventListener('visibilitychange', onVisibilityChange);
        return () => document.removeEventListener('visibilitychange', onVisibilityChange);
    }, []);

    return <SpinningMoney key={run} {...props} />;
}

export default RollingMoney;
