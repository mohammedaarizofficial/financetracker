import { useNavigate } from 'react-router-dom';
import { useContext, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import Logo from '../../components/Logo';

interface LoginProps {
    Username: string;
    Password: string;
    setUsername: React.Dispatch<React.SetStateAction<string>>;
    setPassword: React.Dispatch<React.SetStateAction<string>>;
}

const headline = ['Keep', 'the', 'books', 'straight.'];

function Login({ Username, Password, setUsername, setPassword }: LoginProps) {
    const navigate = useNavigate();
    const auth = useContext(AuthContext);
    const API_URL = import.meta.env.VITE_API_URL;
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [slow, setSlow] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [showPassword, setShowPassword] = useState<boolean>(false);

    // Free-tier hosting can take a while to wake up; tell people why they are waiting.
    useEffect(() => {
        if (!submitting) return;
        const timer = setTimeout(() => setSlow(true), 4000);
        return () => clearTimeout(timer);
    }, [submitting]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSlow(false);
        setSubmitting(true);
        try {
            const credentials = await fetch(`${API_URL}/users/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: Username,
                    password: Password,
                }),
            });
            const data = await credentials.json();
            if (credentials.ok) {
                localStorage.setItem('token', data.token);
                auth?.login();
                navigate('/dashboard');
            } else {
                console.log('not able to navigate');
                setError('That username and password do not match.');
                setSubmitting(false);
            }
        } catch (error) {
            console.log(error);
            setError('Could not reach the server. Check your connection and try again.');
            setSubmitting(false);
        }
    };

    return (
        <div className="relative grid min-h-screen overflow-hidden bg-bone lg:grid-cols-[1.25fr_1fr]">
            {/* Oversized glyph, cropped by the edge of the screen */}
            <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[30%] left-[22%] select-none font-display text-[min(60vw,34rem)] font-extrabold leading-none tracking-tighter text-expense"
                initial={{ opacity: 0, y: 80, rotate: 14 }}
                animate={{ opacity: 1, y: 0, rotate: 6 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
                ₹
            </motion.span>

            <section className="relative z-10 flex flex-col justify-between p-6 sm:p-12">
                <Logo />

                <div className="py-16 lg:py-0">
                    <h1 className="text-[clamp(3.5rem,9.5vw,9rem)] font-extrabold leading-[0.88]">
                        {headline.map((word, i) => (
                            <span key={word} className="mr-[0.22em] inline-block overflow-hidden align-bottom">
                                <motion.span
                                    className="inline-block"
                                    initial={{ y: '105%' }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 0.9, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    {word}
                                </motion.span>
                            </span>
                        ))}
                    </h1>
                    <motion.p
                        className="mt-6 max-w-sm text-lg font-medium"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9, duration: 0.8 }}
                    >
                        Write down what came in and what went out. The rest takes care of itself.
                    </motion.p>
                </div>

                <p className="label hidden lg:block">Private to your account</p>
            </section>

            <motion.main
                className="relative z-10 flex items-center border-t-[1.5px] border-ink bg-sheet p-6 sm:p-12 lg:border-l-[1.5px] lg:border-t-0"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className="mx-auto w-full max-w-sm">
                    <h2 className="text-5xl font-extrabold">Sign in</h2>

                    <form onSubmit={handleSubmit} className="mt-10 space-y-8">
                        <div>
                            <label htmlFor="username" className="label mb-1 block">
                                Username
                            </label>
                            <input
                                type="text"
                                id="username"
                                autoComplete="username"
                                className="field"
                                placeholder="your name"
                                value={Username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <div className="mb-1 flex items-center justify-between">
                                <label htmlFor="password" className="label">
                                    Password
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    className="label link-line !text-ink"
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                autoComplete="current-password"
                                className="field"
                                placeholder="••••••••"
                                value={Password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {error && (
                            <motion.p
                                role="alert"
                                className="border-l-[3px] border-expense bg-expense/10 py-2 pl-3 pr-2 text-sm font-medium text-expense"
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: [0, -6, 6, -3, 0] }}
                                transition={{ duration: 0.45 }}
                            >
                                {error}
                            </motion.p>
                        )}

                        <button
                            type="submit"
                            disabled={submitting}
                            className="group relative flex h-14 w-full items-center justify-between overflow-hidden bg-ink px-6 text-bone transition-opacity after:absolute after:inset-0 after:origin-left after:scale-x-0 after:bg-expense after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 disabled:opacity-70"
                        >
                            <span className="relative z-10 font-display text-lg font-bold tracking-tight">
                                {submitting ? 'Signing in…' : 'Sign in'}
                            </span>
                            <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                        </button>

                        {submitting && slow && (
                            <p className="text-sm text-mute">Still going. The server is waking up and can take up to 30 seconds.</p>
                        )}
                    </form>

                    <p className="mono mt-12 border-t border-rule pt-5 text-xs text-mute">
                        Want a look around? Try <span className="bg-marker px-1 text-ink">user</span> with{' '}
                        <span className="bg-marker px-1 text-ink">user123</span>
                    </p>
                </div>
            </motion.main>
        </div>
    );
}

export default Login;
