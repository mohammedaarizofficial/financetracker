import { motion } from 'motion/react';
import Logo from './Logo';

function Loader() {
    return (
        <motion.div
            className="fixed inset-0 z-[200] flex flex-col justify-between bg-ink p-8 text-bone sm:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="status"
            aria-live="polite"
        >
            <Logo inverted />

            <div>
                <p className="label !text-bone/50">One moment</p>
                <h2 className="mt-4 max-w-2xl font-display text-5xl font-extrabold leading-[0.95] tracking-tighter sm:text-7xl">
                    Opening the books<span className="text-expense">.</span>
                </h2>
                <p className="mt-6 max-w-md text-bone/60">
                    The first visit can take up to half a minute while the server wakes up. After that, it is quick.
                </p>
                <div className="relative mt-10 h-px w-full max-w-md overflow-hidden bg-bone/20">
                    <div className="absolute inset-y-0 left-0 w-2/5 animate-slide bg-bone" />
                </div>
            </div>

            <p className="label !text-bone/40">Loading your accounts</p>
        </motion.div>
    );
}

export default Loader;
