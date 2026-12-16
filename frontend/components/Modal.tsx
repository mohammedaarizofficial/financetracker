import type { ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface ModalProps {
    title: string;
    subtitle: string;
    accent: 'income' | 'expense' | 'neutral';
    onClose: () => void;
    children: ReactNode;
}

const accents = {
    income: 'bg-income',
    expense: 'bg-expense',
    neutral: 'bg-marker',
};

function Modal({ title, subtitle, accent, onClose, children }: ModalProps) {
    return (
        <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
            <Dialog.Portal forceMount>
                <Dialog.Overlay asChild forceMount>
                    <motion.div
                        className="fixed inset-0 z-[100] bg-ink/55 backdrop-blur-[2px]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                    />
                </Dialog.Overlay>

                <div className="pointer-events-none fixed inset-0 z-[101] flex items-end justify-center sm:items-center sm:p-6">
                    <Dialog.Content asChild forceMount>
                        <motion.div
                            data-lenis-prevent
                            className="pointer-events-auto relative w-full max-w-lg overflow-hidden bg-sheet shadow-[8px_8px_0_0_#121210] sm:border-[1.5px] sm:border-ink"
                            initial={{ opacity: 0, y: 40, rotate: -0.6 }}
                            animate={{ opacity: 1, y: 0, rotate: 0 }}
                            exit={{ opacity: 0, y: 24 }}
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        >
                            <div className={`h-2 w-full ${accents[accent]}`} />
                            <div className="flex items-start justify-between gap-6 px-8 pt-7">
                                <div>
                                    <Dialog.Title className="font-display text-4xl font-extrabold tracking-tighter">{title}</Dialog.Title>
                                    <Dialog.Description className="mt-2 text-sm text-mute">{subtitle}</Dialog.Description>
                                </div>
                                <Dialog.Close
                                    aria-label="Close"
                                    className="-mr-2 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-ink hover:text-bone"
                                >
                                    <X className="h-5 w-5" />
                                </Dialog.Close>
                            </div>
                            <div className="px-8 pb-8 pt-7">{children}</div>
                        </motion.div>
                    </Dialog.Content>
                </div>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

export default Modal;
