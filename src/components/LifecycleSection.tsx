'use client';

import { useEffect, useRef, useState } from 'react';

export function LifecycleSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current) return;
            const rect = sectionRef.current.getBoundingClientRect();
            const viewH = window.innerHeight;
            const travelDistance = rect.height - viewH;
            const scrolled = -rect.top;

            let newProgress = scrolled / travelDistance;
            newProgress = Math.max(0, Math.min(1, newProgress));

            setProgress(newProgress);

            if (headerRef.current) {
                if (newProgress > 0.02) {
                    headerRef.current.style.opacity = '1';
                    headerRef.current.style.transform = 'translateY(0)';
                } else {
                    headerRef.current.style.opacity = '0';
                    headerRef.current.style.transform = 'translateY(10px)';
                }
            }

            if (lineRef.current) {
                lineRef.current.style.height = `${newProgress * 100}%`;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const getStepClass = (threshold: number) => {
        const isActive = progress >= threshold - 0.1 && progress < threshold + 0.25;
        return isActive ? 'active step-active' : 'step-inactive';
    };

    return (
        <section ref={sectionRef} id="como-funciona" className="relative w-full bg-canvas border-b border-black/5" style={{ height: '300vh' }}>
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center">

                <div className="max-w-4xl w-full px-6 md:px-12 relative z-10 flex flex-col items-center h-full py-20">
                    <div ref={headerRef} className="text-center mb-16 shrink-0 opacity-0 transition-all duration-700 ease-out translate-y-2">
                        <h2 className="font-sans text-3xl md:text-5xl font-semibold tracking-tight text-obsidian mb-3">
                            The anatomy of a <span className="text-accent">breach</span>
                        </h2>
                        <p className="text-subtle text-base max-w-md mx-auto font-normal">
                            How static GRC leads to compounding security risks.
                        </p>
                    </div>

                    <div className="relative w-full max-w-2xl flex-1 flex flex-col justify-center my-auto">
                        {/* Line */}
                        <div className="absolute left-1/2 top-4 bottom-4 w-px bg-black/5 -translate-x-1/2"></div>
                        <div ref={lineRef} className="absolute left-1/2 top-4 w-[1px] bg-accent -translate-x-1/2 transition-all duration-75 ease-linear h-0 max-h-[calc(100%-2rem)] shadow-[0_0_8px_rgba(255,103,0,0.5)]"></div>

                        <div className="space-y-16 py-8 relative">

                            {/* Step 1 */}
                            <div className={`lifecycle-step group flex items-center justify-between w-full ${getStepClass(0.1)}`}>
                                <div className="w-[42%] text-right pr-8">
                                    <span className="font-mono text-xs text-accent font-medium uppercase tracking-widest block mb-1"> 01 Obsolescence </span>
                                    <h3 className="font-sans text-lg font-semibold tracking-tight text-obsidian mb-1"> The Spreadsheet Trap </h3>
                                </div>
                                <div className="relative shrink-0 z-10">
                                    <div className="w-3 h-3 rounded-full border-2 border-canvas bg-white ring-1 ring-black/10 group-[.active]:bg-accent group-[.active]:ring-accent/30 group-[.active]:shadow-[0_0_10px_rgba(255,103,0,0.4)] transition-all duration-500 ease-out"></div>
                                </div>
                                <div className="w-[42%] pl-8">
                                    <p className="text-sm text-subtle leading-relaxed"> Manual audits are outdated the moment they are printed. </p>
                                </div>
                            </div>

                            {/* Step 2 */}
                            <div className={`lifecycle-step group flex items-center justify-between w-full ${getStepClass(0.35)}`}>
                                <div className="w-[42%] text-right pr-8">
                                    <p className="text-sm text-subtle leading-relaxed"> Technical vulnerabilities lack financial impact data. </p>
                                </div>
                                <div className="relative shrink-0 z-10">
                                    <div className="w-3 h-3 rounded-full border-2 border-canvas bg-white ring-1 ring-black/10 group-[.active]:bg-accent group-[.active]:ring-accent/30 group-[.active]:shadow-[0_0_10px_rgba(255,103,0,0.4)] transition-all duration-500 ease-out"></div>
                                </div>
                                <div className="w-[42%] pl-8">
                                    <span className="font-mono text-xs text-accent font-medium uppercase tracking-widest block mb-1"> 02 Modeling </span>
                                    <h3 className="font-sans text-lg font-semibold tracking-tight text-obsidian mb-1"> The Context Gap </h3>
                                </div>
                            </div>

                            {/* Step 3 */}
                            <div className={`lifecycle-step group flex items-center justify-between w-full ${getStepClass(0.6)}`}>
                                <div className="w-[42%] text-right pr-8">
                                    <span className="font-mono text-xs text-accent font-medium uppercase tracking-widest block mb-1"> 03 Silos </span>
                                    <h3 className="font-sans text-lg font-semibold tracking-tight text-obsidian mb-1"> Fragmented Visibility </h3>
                                </div>
                                <div className="relative shrink-0 z-10">
                                    <div className="w-3 h-3 rounded-full border-2 border-canvas bg-white ring-1 ring-black/10 group-[.active]:bg-accent group-[.active]:ring-accent/30 group-[.active]:shadow-[0_0_10px_rgba(255,103,0,0.4)] transition-all duration-500 ease-out"></div>
                                </div>
                                <div className="w-[42%] pl-8">
                                    <p className="text-sm text-subtle leading-relaxed"> Siloed tools leave blind spots in your infrastructure. </p>
                                </div>
                            </div>

                            {/* Step 4 */}
                            <div className={`lifecycle-step group flex items-center justify-between w-full ${getStepClass(0.85)}`}>
                                <div className="w-[42%] text-right pr-8 flex justify-end">
                                    <div className="inline-flex items-center gap-2 px-2 py-1 bg-red-50 ring-1 ring-red-100/50 rounded text-left shadow-sm">
                                        <span className="text-xs font-medium text-red-600 uppercase tracking-widest">Critical Impact</span>
                                    </div>
                                </div>
                                <div className="relative shrink-0 z-10">
                                    <div className="w-4 h-4 rounded-full border-2 border-canvas bg-white ring-1 ring-black/10 group-[.active]:bg-red-500 group-[.active]:ring-red-500/30 group-[.active]:shadow-[0_0_15px_rgba(239,68,68,0.5)] transition-all duration-500 ease-out"></div>
                                </div>
                                <div className="w-[42%] pl-8">
                                    <span className="font-mono text-xs text-red-500 font-medium uppercase tracking-widest block mb-1"> 04 Consequence </span>
                                    <h3 className="font-sans text-lg font-semibold tracking-tight text-red-500 mb-1"> Exploitable Gaps </h3>
                                    <p className="text-sm text-subtle leading-relaxed mt-1"> Delays lead to compounding security vulnerabilities. </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
