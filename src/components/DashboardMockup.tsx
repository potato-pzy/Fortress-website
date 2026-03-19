import React, { useState } from 'react';
import {
    ShieldCheck, DollarSign, AlertTriangle, LayoutGrid, Radar as RadarIcon, Lock,
    LayoutDashboard, ChevronRight, Search, Bell, Server, KanbanSquare, ArrowUpRight,
    Activity, ShieldAlert
} from "lucide-react";
import {
    ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Tooltip
} from "recharts";

/* ═══════════════════════════════════════════════════════════════════════════
   MOCK DATA
═══════════════════════════════════════════════════════════════════════════ */
const kpiMetrics = [
    { icon: ShieldCheck, label: "Fortress Score", value: "84", suffix: "/100", status: "Nominal", alert: false, trend: "+2.4%" },
    { icon: DollarSign, label: "Financial Exposure", value: "$1.2", suffix: "M", status: "Elevated", alert: true, trend: "+$400k" },
    { icon: AlertTriangle, label: "Critical Assets", value: "12", suffix: "", status: "Action Req", alert: true, trend: "+3" },
    { icon: LayoutGrid, label: "Frameworks Mapped", value: "4", suffix: "", status: "Synced", alert: false, trend: "Stable" },
];

const radarData = [
    { subject: 'Infrastructure', score: 85, fullMark: 100 },
    { subject: 'Data Privacy', score: 65, fullMark: 100 },
    { subject: 'Operational', score: 90, fullMark: 100 },
    { subject: 'Human', score: 70, fullMark: 100 },
    { subject: 'Endpoints', score: 60, fullMark: 100 },
];

// Generate a visually interesting 8x8 grid (64 items)
const heatmapData = Array.from({ length: 64 }).map((_, i) => {
    if ([12, 27, 42, 43, 58].includes(i)) return 'critical';
    if ([6, 7, 14, 33, 49, 50, 61].includes(i)) return 'warning';
    return 'safe';
});

/* ═══════════════════════════════════════════════════════════════════════════
   COMPONENTS
═══════════════════════════════════════════════════════════════════════════ */

// Custom Tooltip for the Radar Chart
const CustomTooltip = ({
    active,
    payload,
}: {
    active?: boolean;
    payload?: Array<{ payload: { subject: string }; value: number }>;
}) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-neutral-900 border border-neutral-700 p-3 rounded-lg shadow-xl">
                <p className="text-neutral-400 text-xs font-mono uppercase tracking-wider mb-1">
                    {payload[0].payload.subject}
                </p>
                <p className="text-orange-500 font-bold text-lg">
                    {payload[0].value} <span className="text-neutral-500 text-sm">/ 100</span>
                </p>
            </div>
        );
    }
    return null;
};

export default function App() {
    const [activeNav, setActiveNav] = useState('Executive Summary');

    return (
        <div className="min-h-screen bg-neutral-950 p-4 sm:p-8 flex items-center justify-center font-sans text-neutral-200">
            {/* Main Application Window Container */}
            <div className="w-full max-w-[1280px] h-[800px] bg-neutral-950 rounded-2xl border border-neutral-800 shadow-2xl flex flex-col overflow-hidden relative z-10 ring-1 ring-white/5">

                {/* Mock Browser Header */}
                <div className="h-12 bg-neutral-900/80 border-b border-neutral-800 flex items-center px-4 gap-4 flex-shrink-0 backdrop-blur-md">
                    <div className="flex gap-2.5">
                        <div className="w-3 h-3 rounded-full bg-[#FF5F57] shadow-sm" />
                        <div className="w-3 h-3 rounded-full bg-[#FEBC2E] shadow-sm" />
                        <div className="w-3 h-3 rounded-full bg-[#28C840] shadow-sm" />
                    </div>
                    <div className="flex-1 flex justify-center">
                        <div className="bg-neutral-950 border border-neutral-800 rounded-md px-12 sm:px-32 py-1.5 flex items-center justify-center shadow-inner">
                            <span className="font-mono text-[11px] text-neutral-500 tracking-wider flex items-center gap-2">
                                <Lock size={12} className="text-neutral-600" />
                                fortress.risknox.io/command-center
                            </span>
                        </div>
                    </div>
                    <div className="w-16"></div> {/* Spacer for balance */}
                </div>

                <div className="flex flex-1 overflow-hidden relative">
                    {/* Ambient Background Glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none" />

                    {/* Sidebar */}
                    <aside className="w-[240px] bg-neutral-900/30 border-r border-neutral-800 flex flex-col flex-shrink-0 relative z-10 hidden md:flex backdrop-blur-sm">
                        <div className="p-5 border-b border-neutral-800/50 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
                                <ShieldAlert size={18} className="text-white" />
                            </div>
                            <span className="font-bold text-lg tracking-tight text-white">Risknox</span>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                            <div className="font-mono text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-4 px-2">
                                Platform
                            </div>
                            <nav className="flex flex-col gap-2">
                                {/* Active Dropdown Module */}
                                <div className="flex flex-col mb-2 bg-neutral-900/80 rounded-xl border border-neutral-700/50 overflow-hidden shadow-sm">
                                    <div className="flex items-center justify-between px-3 py-3 text-neutral-200 cursor-pointer hover:bg-neutral-800 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <LayoutDashboard size={16} className="text-orange-500" />
                                            <span className="text-[13px] font-semibold">Command Center</span>
                                        </div>
                                        <ChevronRight size={14} className="text-neutral-500 transform rotate-90" />
                                    </div>
                                    <div className="pl-10 pr-3 pb-3 pt-1 flex flex-col gap-2">
                                        <div className="text-orange-500 text-[12px] font-medium flex items-center gap-2 bg-orange-500/10 py-1.5 px-2 rounded-md">
                                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_#f97316]"></div>
                                            Executive Summary
                                        </div>
                                    </div>
                                </div>

                                {/* Standard Nav Items */}
                                {[
                                    { icon: RadarIcon, label: "Unified Risk" },
                                    { icon: Activity, label: "Threat Intelligence" },
                                    { icon: DollarSign, label: "Financial Exposure" },
                                    { icon: KanbanSquare, label: "Active Remediation" },
                                ].map((item, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveNav(item.label)}
                                        className={`flex items-center px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 text-left w-full gap-3 text-[13px] font-medium ${activeNav === item.label
                                            ? 'bg-neutral-800 text-white'
                                            : 'text-neutral-400 hover:bg-neutral-800/50 hover:text-neutral-200'
                                            }`}
                                    >
                                        <item.icon size={16} className={activeNav === item.label ? "text-orange-500" : "text-neutral-500"} />
                                        <span>{item.label}</span>
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </aside>

                    {/* Main Content Area */}
                    <main className="flex-1 flex flex-col relative z-10 bg-transparent min-w-0">
                        {/* Internal Topbar */}
                        <header className="h-[64px] px-6 flex items-center justify-between gap-3 border-b border-neutral-800 bg-neutral-950/50 backdrop-blur-xl flex-shrink-0 z-20">
                            <div className="flex items-center gap-2 text-[13px] font-medium text-neutral-500 tracking-wide">
                                <span>Platform</span>
                                <span className="text-neutral-700">/</span>
                                <span className="text-neutral-200">Command Center</span>
                            </div>
                            <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
                                <div className="relative group">
                                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-orange-500 transition-colors" />
                                    <input
                                        type="text"
                                        placeholder="Search CVEs, assets..."
                                        className="bg-neutral-900 border border-neutral-800 text-[13px] text-neutral-200 rounded-full pl-9 pr-4 py-2 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all w-[180px] sm:w-[240px]"
                                    />
                                </div>
                                <button className="relative p-2 text-neutral-400 hover:text-white transition-colors rounded-full hover:bg-neutral-800">
                                    <Bell size={18} />
                                    <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full border-2 border-neutral-950"></span>
                                </button>
                            </div>
                        </header>

                        {/* Scrollable Dashboard Body */}
                        <div className="flex-1 overflow-y-auto p-6 sm:p-8 custom-scrollbar">

                            {/* Page Header */}
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-8">
                                <div>
                                    <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-1">
                                        Executive Dashboard
                                    </h1>
                                    <p className="text-[14px] text-neutral-400">
                                        Live centralized truth source for global risk exposure.
                                    </p>
                                </div>
                                <button className="group bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg text-[13px] font-semibold shadow-[0_0_20px_rgba(249,115,22,0.2)] hover:shadow-[0_0_25px_rgba(249,115,22,0.4)] transition-all flex items-center gap-2">
                                    Export Report
                                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </button>
                            </div>

                            {/* KPI Ribbon */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-6">
                                {kpiMetrics.map((kpi, i) => (
                                    <div key={i} className={`group bg-neutral-900/50 border ${kpi.alert ? 'border-orange-500/30 shadow-[0_0_30px_rgba(249,115,22,0.05)]' : 'border-neutral-800'} rounded-xl p-5 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:border-neutral-700 hover:bg-neutral-900`}>
                                        {/* Subtle background glow for alerts */}
                                        {kpi.alert && (
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2" />
                                        )}

                                        <div className="flex items-center justify-between mb-4 relative z-10">
                                            <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                                                <kpi.icon size={14} className={kpi.alert ? "text-orange-500" : "text-neutral-500"} />
                                                {kpi.label}
                                            </div>
                                            <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${kpi.alert ? 'bg-orange-500/10 text-orange-500' : 'bg-neutral-800 text-neutral-400'}`}>
                                                {kpi.trend}
                                            </span>
                                        </div>

                                        <div className="flex items-end justify-between relative z-10">
                                            <div className="flex items-baseline gap-1">
                                                <span className={`text-3xl font-bold font-mono tracking-tighter ${kpi.alert ? "text-white" : "text-neutral-200"}`}>
                                                    {kpi.value}
                                                </span>
                                                {kpi.suffix && (
                                                    <span className="text-sm font-mono text-neutral-500">
                                                        {kpi.suffix}
                                                    </span>
                                                )}
                                            </div>
                                            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${kpi.alert ? 'text-orange-500' : 'text-neutral-500'}`}>
                                                {kpi.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Top Grid (Charts & Visualizations) */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6">

                                {/* 1. Unified Risk (Radar Chart) */}
                                <div className="col-span-1 bg-neutral-900/40 border border-neutral-800 rounded-xl p-6 relative overflow-hidden flex flex-col min-h-[300px] hover:border-neutral-700 transition-colors">
                                    <div className="flex items-center justify-between mb-2 z-10">
                                        <div className="flex items-center gap-2 text-[12px] font-mono font-bold text-white uppercase tracking-widest">
                                            <RadarIcon size={16} className="text-orange-500" /> Unified Posture
                                        </div>
                                    </div>
                                    <p className="text-[12px] text-neutral-500 mb-2 z-10">Cross-domain security mapping</p>

                                    <div className="flex-1 w-full relative -mt-4 z-0">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                                <PolarGrid stroke="#3f3f46" strokeDasharray="3 3" />
                                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa', fontSize: 10, fontFamily: 'monospace' }} />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Radar name="Score" dataKey="score" stroke="#f97316" strokeWidth={2} fill="#f97316" fillOpacity={0.2} />
                                            </RadarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                {/* 2. Financial Risk Quantification */}
                                <div className="col-span-1 bg-neutral-900/40 border border-neutral-800 rounded-xl p-6 relative overflow-hidden flex flex-col min-h-[300px] hover:border-neutral-700 transition-colors">
                                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-red-500/5 rounded-full blur-[40px] pointer-events-none" />

                                    <div className="flex items-center gap-2 text-[12px] font-mono font-bold text-white uppercase tracking-widest mb-2 z-10">
                                        <DollarSign size={16} className="text-orange-500" /> Financial Exposure
                                    </div>
                                    <p className="text-[12px] text-neutral-500 mb-8 z-10">Monetary loss projection vs Remediation</p>

                                    <div className="flex flex-col gap-6 mt-2 flex-1 justify-center z-10">
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="text-[11px] text-neutral-400 font-mono uppercase tracking-widest">Projected Impact</div>
                                                <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                                            </div>
                                            <div className="text-5xl font-bold text-white font-mono tracking-tighter drop-shadow-md">
                                                $2.4<span className="text-3xl text-neutral-500">M</span>
                                            </div>
                                        </div>

                                        <div className="h-px w-full bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-800" />

                                        <div className="flex justify-between items-end bg-neutral-950/50 p-4 rounded-lg border border-neutral-800">
                                            <div>
                                                <div className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest mb-1">Est. Fix Cost</div>
                                                <div className="text-xl font-bold text-neutral-200 font-mono tracking-tight">$180K</div>
                                            </div>
                                            <div className="text-[11px] font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1.5 rounded border border-emerald-400/20 font-mono tracking-wider">
                                                +13.3x ROI
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* 3. Infrastructure Heatmaps */}
                                <div className="col-span-1 bg-neutral-900/40 border border-neutral-800 rounded-xl p-6 relative overflow-hidden flex flex-col min-h-[300px] hover:border-neutral-700 transition-colors">
                                    <div className="flex items-center justify-between mb-2 z-10">
                                        <div className="flex items-center gap-2 text-[12px] font-mono font-bold text-white uppercase tracking-widest">
                                            <Server size={16} className="text-orange-500" /> Asset Heatmap
                                        </div>
                                        <div className="text-[10px] font-mono text-neutral-500 bg-neutral-800 px-2 py-1 rounded">LIVE</div>
                                    </div>
                                    <p className="text-[12px] text-neutral-500 mb-6 z-10">Real-time network node status</p>

                                    <div className="flex-1 flex flex-col justify-center z-10">
                                        <div className="grid grid-cols-8 gap-2">
                                            {heatmapData.map((status, i) => (
                                                <div
                                                    key={i}
                                                    className={`w-full aspect-square rounded-[4px] transition-all duration-500 cursor-pointer hover:scale-110 ${status === 'critical'
                                                        ? 'bg-orange-500 shadow-[0_0_12px_#f97316] animate-pulse z-10 relative ring-1 ring-orange-400'
                                                        : status === 'warning'
                                                            ? 'bg-amber-500/80 hover:bg-amber-400'
                                                            : 'bg-neutral-800 hover:bg-neutral-600'
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                        <div className="flex justify-between mt-6 pt-4 border-t border-neutral-800/50">
                                            <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-widest flex items-center gap-2">
                                                <span className="w-2.5 h-2.5 rounded-sm bg-neutral-800 border border-neutral-700"></span> Secured
                                            </span>
                                            <span className="text-[10px] text-orange-500 font-mono uppercase tracking-widest flex items-center gap-2 font-bold">
                                                <span className="w-2.5 h-2.5 rounded-sm bg-orange-500 shadow-[0_0_8px_#f97316]"></span> Critical
                                            </span>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </main>
                </div>
            </div>

            {/* Global Styles injection for custom scrollbar */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background-color: #3f3f46;
                    border-radius: 20px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background-color: #52525b;
                }
            `}} />
        </div>
    );
}