import { Satellite } from 'lucide-react';

export default function AuthLayout({ children, title, subtitle }: { children: React.ReactNode, title: string, subtitle: string }) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-dark-900 relative overflow-hidden">
            {/* Background styling elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-info/20 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-accent/20 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="z-10 w-full max-w-md p-8 glass-panel border border-dark-700/50 relative overflow-hidden">
                {/* Decorative thin line at top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-info via-brand-accent to-brand-warning"></div>

                <div className="flex flex-col items-center mb-8">
                    <div className="bg-brand-accent/10 p-3 rounded-xl text-brand-accent mb-4 ring-1 ring-brand-accent/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                        <Satellite size={32} />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-white">{title}</h1>
                    <p className="text-sm text-slate-400 mt-2 text-center">{subtitle}</p>
                </div>

                {children}
            </div>
        </div>
    );
}
