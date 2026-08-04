import { Globe, Crosshair, ArrowRight, MapPin, Zap, BarChart3, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-transparent flex flex-col font-sans animate-fade-in text-brand-text overflow-hidden relative">
            
            {/* Top Navbar */}
            <nav className="w-full flex justify-between items-center px-8 md:px-16 py-6 z-50">
                <div className="flex items-center gap-2">
                    <Globe size={28} className="text-brand-primary" />
                    <span className="font-poppins font-bold text-2xl tracking-wide text-white">GeoScan <span className="text-brand-primary">AI</span></span>
                </div>
                
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
                    <a href="#" className="hover:text-white transition-colors">Home</a>
                    <a href="#" className="hover:text-white transition-colors">Map</a>
                    <a href="#" className="hover:text-white transition-colors">Analytics</a>
                    <a href="#" className="hover:text-white transition-colors">About</a>
                    <a href="#" className="hover:text-white transition-colors">Contact</a>
                </div>
                
                <Link to="/login" className="btn-primary py-2.5 text-sm hidden md:block">
                    Launch Map
                </Link>
            </nav>

            {/* Hero Section */}
            <main className="flex-1 flex flex-col lg:flex-row items-center justify-between px-8 md:px-16 py-12 lg:py-0 z-10 relative">
                
                {/* Background decorative glows */}
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-brand-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-brand-secondary/10 blur-[120px] rounded-full pointer-events-none"></div>

                {/* Left Section (Hero Content) */}
                <div className="w-full lg:w-1/2 flex flex-col items-start gap-6 relative z-10 pr-0 lg:pr-12">
                    <div className="inline-flex items-center gap-2 bg-brand-primary/10 border border-brand-primary/20 px-4 py-2 rounded-full text-brand-primary text-sm font-semibold shadow-[0_0_15px_rgba(0,207,255,0.1)]">
                        🌐 AI-Powered Geospatial Intelligence
                    </div>
                    
                    <h1 className="font-poppins text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-white">
                        Smart Mapping <br />
                        <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
                            Drives Better Decisions
                        </span>
                    </h1>
                    
                    <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed max-w-2xl">
                        Analyze real-time geospatial data, monitor locations, and gain actionable insights with AI-powered mapping technology.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
                        <Link to="/login" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 text-lg">
                            Explore Map
                            <ArrowRight size={20} />
                        </Link>
                        <a href="#" className="btn-secondary w-full sm:w-auto text-center text-lg">
                            Learn More
                        </a>
                    </div>
                    
                    {/* Stats */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mt-12 pt-8 border-t border-white/10 w-full">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                <MapPin size={20} className="text-brand-secondary" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-white text-lg">500+</span>
                                <span className="text-xs text-slate-400 uppercase tracking-wider">Locations Tracked</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                <Zap size={20} className="text-brand-primary" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-white text-lg">Real-time</span>
                                <span className="text-xs text-slate-400 uppercase tracking-wider">Updates</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                <BarChart3 size={20} className="text-brand-secondary" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-white text-lg">99%</span>
                                <span className="text-xs text-slate-400 uppercase tracking-wider">Data Accuracy</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Section (Visual Panel) */}
                <div className="w-full lg:w-1/2 mt-16 lg:mt-0 relative flex justify-center z-10">
                    <div className="glass-panel w-full max-w-lg p-2 relative overflow-hidden group">
                        
                        {/* Radars & Map Graphic */}
                        <div className="aspect-square w-full rounded-[16px] bg-[#071725]/80 relative flex items-center justify-center overflow-hidden border border-white/5 shadow-inner">
                            
                            {/* Grid Background */}
                            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(0, 207, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 207, 255, 0.05) 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                            
                            {/* Glowing rings */}
                            <div className="absolute w-[80%] h-[80%] rounded-full border border-brand-primary/20 shadow-[0_0_30px_rgba(0,207,255,0.1)]"></div>
                            <div className="absolute w-[50%] h-[50%] rounded-full border border-brand-primary/30 shadow-[0_0_20px_rgba(0,207,255,0.2)] animate-ping-slow"></div>
                            <div className="absolute w-[20%] h-[20%] rounded-full border border-brand-secondary/40 shadow-[0_0_15px_rgba(0,230,118,0.3)]"></div>
                            
                            {/* Sweeping Radar Bar */}
                            <div className="absolute inset-0 rounded-full animate-radar-spin border-r-2 border-brand-primary/50" style={{ background: 'conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(0, 207, 255, 0.2) 360deg)' }}></div>
                            
                            {/* Map Points/Targets */}
                            <div className="absolute top-[25%] left-[30%] w-2 h-2 rounded-full bg-brand-secondary shadow-[0_0_10px_#00E676] animate-pulse"></div>
                            <div className="absolute top-[60%] left-[70%] w-3 h-3 rounded-full bg-brand-primary shadow-[0_0_15px_#00CFFF] animate-pulse"></div>
                            <div className="absolute top-[40%] left-[65%] w-1.5 h-1.5 rounded-full bg-brand-secondary shadow-[0_0_8px_#00E676]"></div>
                            
                            {/* Center Target Icon */}
                            <div className="relative text-brand-secondary drop-shadow-[0_0_10px_#00E676]">
                                <Crosshair size={48} strokeWidth={1.5} />
                            </div>
                        </div>

                        {/* Status Bar Section */}
                        <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-3">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 size={16} className="text-brand-secondary" />
                                <span className="text-sm font-medium text-slate-300">Analysis Complete – Active Zones Detected</span>
                            </div>
                            <div className="w-full h-1.5 bg-[#071725] rounded-full overflow-hidden relative">
                                {/* Glowing neon progress bar */}
                                <div className="absolute top-0 left-0 h-full w-[85%] bg-gradient-to-r from-brand-primary to-brand-secondary shadow-[0_0_10px_#00E676]"></div>
                            </div>
                        </div>
                        
                    </div>
                </div>
            </main>
        </div>
    );
}
