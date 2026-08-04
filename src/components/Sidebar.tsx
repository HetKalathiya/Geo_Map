import React, { useEffect, useState, useMemo } from 'react';
import { Activity, Building2, Trees, CarFront, ChevronDown, ChevronUp, AlertCircle, Download, Share2, FileText, CheckCircle, TrendingUp, TrendingDown, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';
import type { Region } from '../utils/regions';

interface SidebarProps {
    className?: string;
    selectedRegion: Region | null;
    activeYear: number;
}

const generateMockData = (seed: number) => {
    return [2019, 2020, 2021, 2022, 2023, 2024].map((year, i) => ({
        year: year.toString(),
        building: Math.floor(100 + seed * 20 + i * 40 + Math.random() * 50),
        vegetation: Math.floor(400 - seed * 10 - i * 15 + Math.random() * 40),
        traffic: Math.floor(150 + seed * 15 + i * 50 + Math.random() * 60)
    }));
};

function AnimatedCounter({ value }: { value: number }) {
    const spring = useSpring(0, { bounce: 0, duration: 2000 });
    const display = useTransform(spring, (current) => Math.round(current).toLocaleString());

    useEffect(() => {
        spring.set(value);
    }, [value, spring]);

    return <motion.span>{display}</motion.span>;
}

export default function Sidebar({ selectedRegion, activeYear }: SidebarProps) {
    const [chartType, setChartType] = useState<'area' | 'line' | 'bar'>('area');
    const [alertsOpen, setAlertsOpen] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const chartData = useMemo(() => {
        if (selectedRegion) {
            const seed = selectedRegion.id.charCodeAt(0) % 10;
            return generateMockData(seed);
        } else {
            return generateMockData(1);
        }
    }, [selectedRegion]);

    const currentData = useMemo(() => {
        return chartData.find(d => d.year === activeYear.toString()) || {
            building: 0, vegetation: 0, traffic: 0, year: activeYear.toString()
        };
    }, [chartData, activeYear]);

    const prevData = useMemo(() => {
        const prevYear = (activeYear - 1).toString();
        return chartData.find(d => d.year === prevYear) || currentData;
    }, [chartData, activeYear, currentData]);

    const regionName = selectedRegion ? selectedRegion.name : "Global Overview";
    const statusBadge: string = selectedRegion ? "Growth" : "Stable";

    return (
        <motion.div
            className="absolute top-4 right-4 bottom-4 z-[1000] flex pointer-events-none"
            initial={false}
            animate={{ x: isOpen ? 0 : 'calc(100% + 2rem)' }}
            transition={{ type: 'spring', damping: 25, stiffness: 180, mass: 0.8 }}
        >
            <div className="relative h-full">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className={`absolute -left-9 top-8 w-9 h-12 flex items-center justify-center pointer-events-auto backdrop-blur-xl border-y border-l rounded-l-xl transition-all duration-300 group
                        ${isOpen
                            ? 'bg-gradient-to-r from-brand-info/10 to-transparent border-brand-info/30 text-brand-info shadow-[0_0_10px_rgba(59,130,246,0.15)]'
                            : 'bg-gradient-to-r from-brand-info/30 to-brand-info/10 border-brand-info/50 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                        }
                    `}
                >
                    {isOpen ? <ChevronRight size={20} className="group-hover:scale-110 transition-transform" /> : <ChevronLeft size={20} className="group-hover:scale-110 transition-transform animate-pulse" />}
                </motion.button>

                <motion.aside
                    className={`pointer-events-auto h-full w-80 lg:w-[380px] flex flex-col overflow-hidden bg-gradient-to-b from-[#020610]/95 via-[#031022]/95 to-[#020b16]/95 backdrop-blur-2xl rounded-2xl border`}
                    animate={{
                        boxShadow: isOpen
                            ? '0 0 40px rgba(59,130,246,0.2), inset 0 0 20px rgba(59,130,246,0.05)'
                            : '0 0 0px rgba(59,130,246,0)',
                        borderColor: isOpen
                            ? 'rgba(59,130,246,0.4)'
                            : 'rgba(30,58,95,0.4)'
                    }}
                >
                    {/* Top Section */}
                    <div className="p-5 border-b border-dark-700/50 bg-[#061428]/80 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-info/10 rounded-full blur-3xl pointer-events-none" />
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={regionName}
                                initial={{ x: 20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                exit={{ x: -20, opacity: 0 }}
                                className="relative z-10"
                            >
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h2 className="text-xl font-bold text-white flex items-center gap-2 drop-shadow-md">
                                            <Activity size={20} className="text-brand-info drop-shadow-[0_0_5px_rgba(59,130,246,0.8)]" />
                                            {regionName}
                                        </h2>
                                        <p className="text-sm text-slate-400 mt-1 flex items-center gap-2">
                                            <span className="relative flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-info opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-info"></span>
                                            </span>
                                            Year: {activeYear}
                                        </p>
                                    </div>
                                    <div className={`px-2 py-1 rounded-md text-xs font-bold ${statusBadge === 'Critical' ? 'bg-brand-alert/20 text-brand-alert' : statusBadge === 'Growth' ? 'bg-brand-accent/20 text-brand-accent' : 'bg-slate-700/50 text-slate-300'}`}>
                                        {statusBadge}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="flex-1 overflow-y-auto p-5 pb-6 space-y-6">

                        {/* Metric Cards */}
                        <div className="grid grid-cols-2 gap-3">
                            <MetricCard
                                title="Buildings"
                                value={currentData.building}
                                prevValue={prevData.building}
                                data={chartData}
                                dataKey="building"
                                icon={Building2}
                                colorClass="text-brand-info"
                                shadowColor="from-brand-info/20"
                                isGood={currentData.building >= prevData.building}
                            />
                            <MetricCard
                                title="Vegetation"
                                value={currentData.vegetation}
                                prevValue={prevData.vegetation}
                                data={chartData}
                                dataKey="vegetation"
                                icon={Trees}
                                colorClass="text-brand-accent"
                                shadowColor="from-brand-accent/20"
                                isGood={currentData.vegetation >= prevData.vegetation}
                            />
                            <div className="col-span-2">
                                <MetricCard
                                    title="Traffic Density"
                                    value={currentData.traffic}
                                    prevValue={prevData.traffic}
                                    data={chartData}
                                    dataKey="traffic"
                                    icon={CarFront}
                                    colorClass="text-brand-warning"
                                    shadowColor="from-brand-warning/20"
                                    isGood={currentData.traffic <= prevData.traffic}
                                    badge={currentData.traffic > 300 ? "High Congestion" : undefined}
                                    fullWidth
                                />
                            </div>
                        </div>

                        {/* AI Insight Box */}
                        <div className="bg-gradient-to-r from-brand-info/10 to-transparent p-4 rounded-xl border-l-[3px] border-brand-info relative overflow-hidden group">
                            <div className="absolute inset-0 bg-brand-info/5 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" />
                            <h3 className="text-[11px] font-bold text-brand-info uppercase tracking-wider flex items-center gap-2 mb-2">
                                <Activity size={14} className="animate-pulse" />
                                AI Observations
                            </h3>
                            <p className="text-sm text-slate-300 leading-relaxed font-light">
                                {selectedRegion
                                    ? `Urban density in ${selectedRegion.name} has shown rapid growth along major transit corridors. Analysis indicates a proportional decrease in peripheral vegetation coverage.`
                                    : 'Global metrics indicate a steady urbanization pattern across all monitored regions with localized traffic hotspots emerging.'}
                            </p>
                        </div>

                        {/* Historical Trend Upgrade */}
                        <div>
                            <div className="flex justify-between items-center mb-3">
                                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                                    <Eye size={16} className="text-brand-info" />
                                    Historical Trend
                                </h3>
                                <div className="flex gap-1 bg-dark-900/50 p-1 rounded-lg border border-dark-700/50">
                                    {(['area', 'line', 'bar'] as const).map(type => (
                                        <button
                                            key={type}
                                            onClick={() => setChartType(type)}
                                            className={`px-2 py-1 text-[10px] uppercase font-bold rounded transition-colors ${chartType === type ? 'bg-brand-info text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="h-56 w-full bg-dark-900/40 rounded-xl p-3 border border-dark-700/50 relative group">
                                <ResponsiveContainer width="100%" height="100%">
                                    {chartType === 'area' ? (
                                        <AreaChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                                            <defs>
                                                <linearGradient id="colorBuilding" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.6} />
                                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                                </linearGradient>
                                                <linearGradient id="colorVeg" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.6} />
                                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(8px)', border: '1px solid rgba(51, 65, 85, 0.5)', borderRadius: '8px', color: '#fff', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}
                                                itemStyle={{ fontSize: 12, fontWeight: 'bold' }}
                                                labelStyle={{ fontSize: 12, color: '#94a3b8', marginBottom: '4px' }}
                                            />
                                            <ReferenceLine x={activeYear.toString()} stroke="#f59e0b" strokeDasharray="3 3" />
                                            <Area type="monotone" dataKey="building" stroke="#3b82f6" fillOpacity={1} fill="url(#colorBuilding)" strokeWidth={2} name="Buildings" animationDuration={1000} />
                                            <Area type="monotone" dataKey="vegetation" stroke="#10b981" fillOpacity={1} fill="url(#colorVeg)" strokeWidth={2} name="Vegetation" animationDuration={1000} />
                                        </AreaChart>
                                    ) : chartType === 'line' ? (
                                        <LineChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                                            <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(8px)', border: '1px solid rgba(51, 65, 85, 0.5)', borderRadius: '8px', color: '#fff', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}
                                                itemStyle={{ fontSize: 12, fontWeight: 'bold' }}
                                                labelStyle={{ fontSize: 12, color: '#94a3b8', marginBottom: '4px' }}
                                            />
                                            <ReferenceLine x={activeYear.toString()} stroke="#f59e0b" strokeDasharray="3 3" />
                                            <Line type="monotone" dataKey="building" stroke="#3b82f6" strokeWidth={3} name="Buildings" animationDuration={1000} />
                                            <Line type="monotone" dataKey="vegetation" stroke="#10b981" strokeWidth={3} name="Vegetation" animationDuration={1000} />
                                        </LineChart>
                                    ) : (
                                        <BarChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                                            <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                                            <Tooltip
                                                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                                                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(8px)', border: '1px solid rgba(51, 65, 85, 0.5)', borderRadius: '8px', color: '#fff', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}
                                                itemStyle={{ fontSize: 12, fontWeight: 'bold' }}
                                                labelStyle={{ fontSize: 12, color: '#94a3b8', marginBottom: '4px' }}
                                            />
                                            <ReferenceLine x={activeYear.toString()} stroke="#f59e0b" strokeDasharray="3 3" />
                                            <Bar dataKey="building" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Buildings" animationDuration={1000} />
                                            <Bar dataKey="vegetation" fill="#10b981" radius={[4, 4, 0, 0]} name="Vegetation" animationDuration={1000} />
                                        </BarChart>
                                    )}
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Alerts Section */}
                        <div className="border border-dark-700/50 rounded-xl overflow-hidden bg-dark-900/40">
                            <button
                                onClick={() => setAlertsOpen(!alertsOpen)}
                                className="w-full p-3 flex justify-between items-center bg-dark-800/80 hover:bg-dark-700/80 transition-colors"
                            >
                                <span className="text-sm font-semibold flex items-center gap-2 text-white">
                                    <AlertCircle size={16} className="text-brand-alert drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]" />
                                    Active Alerts
                                </span>
                                {alertsOpen ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                            </button>
                            <AnimatePresence>
                                {alertsOpen && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-3 space-y-2">
                                            {[
                                                { id: 1, text: "High traffic congestion detected", type: "warning", time: "2h ago" },
                                                { id: 2, text: "Vegetation drop >10%", type: "alert", time: "5h ago" },
                                                { id: 3, text: "Rapid infrastructure expansion", type: "info", time: "1d ago" }
                                            ].map(alert => (
                                                <div key={alert.id} className="flex justify-between items-start p-2 rounded-lg bg-dark-800/50 hover:bg-dark-700/50 cursor-pointer border border-transparent hover:border-slate-600/50 transition-all group">
                                                    <div className="flex items-start gap-2">
                                                        <div className={`mt-1.5 w-2 h-2 rounded-full ${alert.type === 'warning' ? 'bg-brand-warning drop-shadow-[0_0_5px_rgba(251,191,36,0.8)]' : alert.type === 'alert' ? 'bg-brand-alert drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]' : 'bg-brand-info drop-shadow-[0_0_5px_rgba(59,130,246,0.8)]'}`} />
                                                        <div>
                                                            <p className="text-[13px] text-slate-200 group-hover:text-white transition-colors">{alert.text}</p>
                                                            <p className="text-[10px] text-slate-500 mt-0.5">{alert.time}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Footer Controls */}
                    <div className="p-4 border-t border-dark-700/50 bg-[#061428]/80 mt-auto backdrop-blur-md relative z-10">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                                <CheckCircle size={12} className="text-brand-accent drop-shadow-[0_0_5px_rgba(16,185,129,0.8)]" />
                                Data Confidence
                            </span>
                            <span className="text-xs font-bold text-brand-accent bg-brand-accent/10 px-2 py-0.5 rounded-full border border-brand-accent/20">
                                92% (High)
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <button className="flex flex-col items-center justify-center gap-1 py-2 bg-dark-800 hover:bg-dark-700 text-slate-300 hover:text-white rounded-lg border border-dark-600/50 transition-colors group">
                                <FileText size={16} className="group-hover:text-brand-info transition-colors" />
                                <span className="text-[10px] font-semibold uppercase">Report</span>
                            </button>
                            <button className="flex flex-col items-center justify-center gap-1 py-2 bg-dark-800 hover:bg-dark-700 text-slate-300 hover:text-white rounded-lg border border-dark-600/50 transition-colors group">
                                <Download size={16} className="group-hover:text-brand-accent transition-colors" />
                                <span className="text-[10px] font-semibold uppercase">CSV</span>
                            </button>
                            <button className="flex flex-col items-center justify-center gap-1 py-2 bg-brand-info/10 hover:bg-brand-info/20 text-brand-info hover:text-brand-info rounded-lg border border-brand-info/30 transition-colors">
                                <Share2 size={16} />
                                <span className="text-[10px] font-semibold uppercase">Share</span>
                            </button>
                        </div>
                    </div>
                </motion.aside>
            </div>
        </motion.div>
    );
}

// ----------------------------------------------------------------------

interface MetricCardProps {
    title: string;
    value: number;
    prevValue: number;
    data: unknown[];
    dataKey: string;
    icon: React.ElementType;
    colorClass: string;
    shadowColor: string;
    badge?: string;
    isGood: boolean;
    fullWidth?: boolean;
}

function MetricCard({ title, value, prevValue, data, dataKey, icon: Icon, colorClass, shadowColor, badge, isGood, fullWidth }: MetricCardProps) {
    const diff = value - prevValue;
    const pct = prevValue ? ((diff / prevValue) * 100).toFixed(1) : '0.0';
    const isPositive = diff >= 0;

    const valueColor = isGood ? 'text-brand-accent drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'text-brand-alert drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]';
    const borderColor = isGood ? 'hover:border-brand-accent/50' : 'hover:border-brand-alert/50';

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className={`relative bg-dark-900/60 p-4 rounded-xl border border-dark-700/50 ${borderColor} transition-colors overflow-hidden group`}
        >
            <div className={`absolute inset-0 bg-gradient-to-br ${shadowColor} to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`} />

            <div className="relative z-10 flex justify-between items-start">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    <Icon size={16} className={`${colorClass} drop-shadow-[0_0_5px_currentColor]`} />
                    {title}
                </div>
                {badge && (
                    <span className="text-[10px] font-bold bg-brand-warning/20 text-brand-warning px-1.5 py-0.5 rounded border border-brand-warning/30">
                        {badge}
                    </span>
                )}
            </div>

            <div className="relative z-10 mt-3 flex items-end justify-between">
                <div>
                    <div className="text-2xl font-bold text-white tracking-tight">
                        <AnimatedCounter value={value} />
                    </div>
                    <div className={`text-[11px] mt-1 flex items-center gap-1 font-medium ${valueColor}`}>
                        {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        {isPositive ? '+' : ''}{pct}% vs prev
                    </div>
                </div>
                <div className={`${fullWidth ? 'w-24 h-14' : 'w-16 h-10'} opacity-70 group-hover:opacity-100 transition-opacity`}>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <Line
                                type="monotone"
                                dataKey={dataKey}
                                stroke={isGood ? '#10b981' : '#ef4444'}
                                strokeWidth={2}
                                dot={false}
                                isAnimationActive={true}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </motion.div>
    );
}
