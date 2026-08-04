import { useState } from 'react';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate auth logic
        if (email && password) {
            localStorage.setItem('isAuthenticated', 'true');
            navigate('/dashboard');
        }
    };

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to your account to access geospatial intelligence."
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 ml-1">Email</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                            <Mail size={18} />
                        </div>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-dark-900/50 border border-dark-600 text-white rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all placeholder:text-slate-600"
                            placeholder="operator@satdetect.io"
                            required
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 ml-1">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                            <Lock size={18} />
                        </div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-dark-900/50 border border-dark-600 text-white rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all placeholder:text-slate-600"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between text-sm mt-2">
                    <label className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" className="rounded border-dark-600 bg-dark-900/50 text-brand-accent focus:ring-brand-accent focus:ring-offset-dark-900" />
                        <span className="text-slate-400 group-hover:text-slate-300 transition-colors">Remember me</span>
                    </label>
                    <a href="#" className="text-brand-info hover:text-brand-info/80 transition-colors font-medium">Forgot password?</a>
                </div>

                <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-brand-accent text-dark-900 font-bold rounded-lg py-2.5 hover:bg-brand-accent/90 transition-all active:scale-[0.98] shadow-lg shadow-brand-accent/20 mt-6"
                >
                    Sign In
                    <ArrowRight size={18} />
                </button>

                <p className="text-center text-sm text-slate-400 mt-6">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-brand-accent font-medium hover:underline">
                        Request Access
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}
