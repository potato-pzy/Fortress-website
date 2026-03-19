"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  Bell,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Grid,
  Monitor,
  Search,
  Star,
} from "lucide-react";

type CounterProps = { target: number; isFloat?: boolean };

const LiveGrid = React.memo(function LiveGrid() {
  const [activeCells, setActiveCells] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newActive = Array.from(
        { length: Math.floor(Math.random() * 8) + 3 },
        () => Math.floor(Math.random() * 36),
      );
      setActiveCells(newActive);
    }, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-5 rounded-xl bg-[#F8F9FA] border border-black/5 p-3 grid grid-cols-6 gap-2">
      {Array.from({ length: 36 }).map((_, i) => (
        <div
          key={i}
          className={`h-4 rounded-md transition-all duration-300 ${
            activeCells.includes(i)
              ? "bg-[#FF6600]/20 border-[#FF6600] shadow-[0_0_12px_rgba(255,102,0,0.15)]"
              : "bg-[#E2E8F0] border border-[#CBD5E1]"
          }`}
        />
      ))}
    </div>
  );
});

const Counter = ({ target, isFloat = false }: CounterProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let startTimestamp: number | null = null;
        const duration = 1800;
        const step = (ts: number) => {
          if (!startTimestamp) startTimestamp = ts;
          const progress = Math.min((ts - startTimestamp) / duration, 1);
          const val = target * (1 - Math.pow(1 - progress, 3));
          setCount(val);
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.5 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {isFloat ? count.toFixed(2) : Math.floor(count)}
    </span>
  );
};

export default function Page() {
  const dashBars = [45, 62, 78, 55, 82, 70, 90, 65, 75, 50, 88, 60, 72, 45, 85, 68, 92, 55, 78, 65, 80, 70, 88, 60];

  useEffect(() => {
    const size = 128;
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const img = ctx.createImageData(size, size);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255 | 0;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 40;
    }
    ctx.putImageData(img, 0, 0);
    document.documentElement.style.setProperty('--noise-url', `url(${c.toDataURL('image/png')})`);
  }, []);

  useEffect(() => {
    const sel = '.reveal, .reveal-scale, .reveal-right, .stagger-up, .stagger-scale, .stagger-left';
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll(sel).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const heroBars = useMemo(() => {
    const numBars = 15;
    return Array.from({ length: numBars }).map((_, i) => {
      const position = i / (numBars - 1);
      const center = 0.5;
      const distanceFromCenter = Math.abs(position - center);
      const heightPercentage = Math.pow(distanceFromCenter * 2, 1.2);
      const height = 25 + (65 - 25) * heightPercentage;
      return {
        height,
        delay: i * 0.1,
        width: 100 / numBars,
      };
    });
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0F172A] font-sans selection:bg-[#FF6600]/10 selection:text-[#FF6600]">
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --primary: #FF6600;
          --primary-dim: rgba(255, 102, 0, 0.12);
          --text: #0F172A;
          --muted: #475569;
          --r-xl: 32px;
        }

        body::after {

        .reveal { opacity: 0; transform: translateY(36px); transition: opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1); }
        .reveal.visible { opacity: 1; transform: none; }
        .reveal-scale { opacity: 0; transform: scale(.92); transition: opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1); }
        .reveal-scale.visible { opacity: 1; transform: none; }
        .reveal-right { opacity: 0; transform: translateX(48px); transition: opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1); }
        .reveal-right.visible { opacity: 1; transform: none; }

        .stagger-up > * { opacity: 0; transform: translateY(32px); transition: opacity .6s cubic-bezier(.16,1,.3,1), transform .6s cubic-bezier(.16,1,.3,1); }
        .stagger-up.visible > * { opacity: 1; transform: none; }
        .stagger-up.visible > *:nth-child(1) { transition-delay: .05s; }
        .stagger-up.visible > *:nth-child(2) { transition-delay: .1s; }
        .stagger-up.visible > *:nth-child(3) { transition-delay: .15s; }
        .stagger-up.visible > *:nth-child(4) { transition-delay: .2s; }

        .stagger-scale > * { opacity: 0; transform: scale(.85) translateY(24px); transition: opacity .6s cubic-bezier(.16,1,.3,1), transform .6s cubic-bezier(.16,1,.3,1); }
        .stagger-scale.visible > * { opacity: 1; transform: none; }
        .stagger-scale.visible > *:nth-child(1) { transition-delay: .06s; }
        .stagger-scale.visible > *:nth-child(2) { transition-delay: .12s; }
        .stagger-scale.visible > *:nth-child(3) { transition-delay: .18s; }
        .stagger-scale.visible > *:nth-child(4) { transition-delay: .24s; }

        .stagger-left > * { opacity: 0; transform: translateX(-32px); transition: opacity .6s cubic-bezier(.16,1,.3,1), transform .6s cubic-bezier(.16,1,.3,1); }
        .stagger-left.visible > * { opacity: 1; transform: none; }
        .stagger-left.visible > *:nth-child(1) { transition-delay: .08s; }
        .stagger-left.visible > *:nth-child(2) { transition-delay: .16s; }
        .stagger-left.visible > *:nth-child(3) { transition-delay: .2s; }

        @keyframes pulseBar {
          0% { transform: scaleY(var(--base-scale)); opacity: 0.6; }
          100% { transform: scaleY(calc(var(--base-scale) + 0.15)); opacity: 1; }
        }
        .hero-bar-anim { animation: pulseBar 2s ease-in-out infinite alternate; }

        @keyframes wave {
          0%, 100% { transform: scaleY(0.4); }
          50% { transform: scaleY(1); }
        }
        .wave-anim { animation: wave 1.4s ease-in-out infinite; transform-origin: bottom; }

        @keyframes trace-grow {
          to { transform: scaleX(1); }
        }
        .trace-anim { animation: trace-grow .8s cubic-bezier(.16,1,.3,1) forwards; transform-origin: left; transform: scaleX(0); }

        @keyframes dash-flow {
          to { stroke-dashoffset: -100; }
        }
        .dash-flow-anim { stroke-dasharray: 8 6; animation: dash-flow 20s linear infinite; }

        @keyframes slide-t {
          to { transform: translateX(calc(-50% - 12px)); }
        }
        .testimonial-track-anim { animation: slide-t 35s linear infinite; }

        @keyframes flow-down {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
        .flow-down-anim { animation: flow-down 3s ease-in-out infinite; }

        .text-gradient { background: linear-gradient(135deg, #E65C00 0%, #FF6600 50%, #FF9933 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
      `}} />


      <section className="relative pt-[180px] pb-20 min-h-screen flex flex-col items-center justify-center text-center overflow-hidden bg-white">
        <div className="absolute top-[9rem] inset-x-0 h-full z-0 flex px-0 pointer-events-none overflow-hidden">
          {heroBars.map((bar, i) => (
            <div
              key={i}
              className="flex-1 hero-bar-anim"
              style={{
                '--base-scale': bar.height / 100,
                animationDelay: `${bar.delay}s`,
                height: '100%',
                flex: `1 0 ${bar.width}%`,
                maxWidth: `${bar.width}%`,
                background: 'linear-gradient(to top, transparent 0%, rgb(255, 102, 0) 25%, transparent 100%)',
                transformOrigin: 'bottom',
                transform: `scaleY(${bar.height / 100})`,
                outline: '1px solid rgba(0, 0, 0, 0)',
                boxSizing: 'border-box',
              } as React.CSSProperties}
            />
          ))}
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-white/95 via-transparent to-white pointer-events-none" />

        <div className="relative z-[2] max-w-[800px] mx-auto px-8 reveal">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FF6600]/20 bg-[#FF6600]/10 text-[#FF6600] text-xs font-bold uppercase tracking-widest font-mono mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6600] animate-pulse" />
            Platform Capabilities
          </div>
          <h1 className="font-display font-normal text-4xl md:text-7xl leading-[1.06] tracking-tight mb-[18px]">
            Everything you need to quantify and secure the enterprise.
          </h1>
          <p className="text-lg md:text-xl text-[#475569] leading-relaxed max-w-[540px] mx-auto mb-7">
            Discover how Risknox Fortress unifies your asset inventory, compliance requirements, and vulnerability data to provide total operational clarity.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="reveal">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FF6600]/20 bg-[#FF6600]/10 text-[#FF6600] text-xs font-bold uppercase tracking-widest font-mono mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6600]" />
              Data Flow
            </div>
          </div>
          <h2 className="font-display font-medium text-[26px] md:text-4xl leading-[1.12] tracking-tight mb-3 reveal" style={{ transitionDelay: '0.1s' }}>
            From raw signals to <span className="text-gradient">quantified business intelligence</span>
          </h2>
          <p className="text-base text-[#475569] leading-relaxed max-w-[760px] mb-8 reveal" style={{ transitionDelay: '0.18s' }}>
            Fortress transforms telemetry into asset context, financial impact, compliance readiness, and executable remediation—end to end.
          </p>

          <div className="space-y-0 relative stagger-left">
            <div className="absolute left-[15px] top-0 bottom-0 w-[2px] bg-[#E2E8F0] z-0 overflow-hidden">
              <div className="w-full h-1/4 bg-gradient-to-b from-transparent via-[#FF6600] to-transparent flow-down-anim" />
            </div>
            {[
              { step: '01', title: 'Ingestion & Discovery', body: 'Native integrations ingest telemetry, alerts, misconfigurations, and CVEs while continuously discovering assets to populate the Asset Inventory.', badge: 'Wazuh · CloudWatch · Splunk' },
              { step: '02', title: 'Contextualization', body: 'Map raw alerts to the exact asset they affect—assign asset value and criticality, then place it into an attack path to show what else is reachable.', badge: 'value · criticality · attack path' },
              { step: '03', title: 'Financial Quantification', body: 'Translate exposure into business impact by calculating Cost of Incident vs Cost of Remediation to prioritize where it matters most.', badge: 'incident cost · remediation cost' },
              { step: '04', title: 'Compliance Mapping', body: 'Cross-reference identified gaps against active audits (ISO 27001, SEBI-CSCRF) to flag failing controls and update compliance readiness.', badge: 'Risk & Compliance' },
              { step: '05', title: 'Action & Mitigation', body: 'Push quantified work into Security Operations—generate tasks in the mitigation board and route fixes to the right team with effort estimates.', badge: 'tasks · owners · timelines' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex gap-[18px] py-[22px] border-b border-[#E2E8F0] last:border-none relative group z-10 hover:before:h-full before:content-[''] before:absolute before:left-[15px] before:top-0 before:w-[2px] before:h-0 before:bg-[#FF6600] before:transition-all before:duration-500 before:z-0"
              >
                <div className="w-8 h-8 rounded-lg border border-[#CBD5E1] bg-white flex items-center justify-center font-mono text-xs font-bold text-[#475569] shrink-0 mt-0.5 group-hover:bg-[#FF6600] group-hover:text-white group-hover:border-[#FF6600] transition-all duration-300 z-10">
                  {item.step}
                </div>
                <div className="relative z-10">
                  <h4 className="font-display text-lg font-bold mb-1.5 text-[#0F172A] group-hover:text-[#FF6600] transition-all">
                    {item.title}
                  </h4>
                  <p className="text-[15px] text-[#475569] leading-relaxed">{item.body}</p>
                  <div className="inline-flex px-2 py-0.5 rounded-full border border-[#CBD5E1] bg-white text-[10px] font-bold font-mono text-[#475569] mt-2 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:border-[#FF6600]/30 group-hover:text-[#FF6600] group-hover:bg-[#FF6600]/10 transition-all duration-300">
                    {item.badge}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 pb-20 relative">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 stagger-scale">
            <div className="lg:col-span-2 p-7 rounded-[32px] bg-white border border-[#E2E8F0] shadow-sm relative group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6600]/30 hover:shadow-orange-500/5">
              <div className="absolute top-5 right-5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] border border-[#BBF7D0] text-[#166534] text-xs font-bold font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
                Severity Triage
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#FF6600]/10 border border-[#FF6600]/15 flex items-center justify-center text-[#FF6600] mb-5">
                <Activity size={22} />
              </div>
              <h3 className="font-display text-xl font-bold mb-2.5">Complete Vulnerability Management</h3>
              <p className="text-[15px] text-[#475569] leading-relaxed max-w-[480px]">Track and classify every threat across your organization. From critical system flaws to low-level authentication warnings, see exactly what is exposed and when it was detected.</p>

              <div className="mt-6 rounded-xl bg-[#F8F9FA] border border-black/5 overflow-hidden">
                <div className="flex items-center gap-1 px-2 py-2 h-12">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-[#FF6600] to-[#FF9933] rounded-sm wave-anim"
                      style={{ height: `${30 + ((i * 37) % 60)}%`, animationDelay: `${i * 0.08}s` }}
                    />
                  ))}
                </div>
                <div className="bg-[#0F172A] border-t border-[#1E293B] p-5 font-mono text-[13px] text-white shadow-inner">
                  <div className="flex gap-1.5 mb-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex gap-2"><span className="text-[#FF6600]">$</span><span>fortress vuln --triage --severity critical</span></div>
                    <div className="text-[#34D399] pl-4 opacity-0 animate-in fade-in fill-mode-forwards duration-300 delay-300">✓ Severity Triage: instantly filter by Critical/High/Medium/Low</div>
                    <div className="text-[#34D399] pl-4 opacity-0 animate-in fade-in fill-mode-forwards duration-300 delay-500">✓ Incident Ledger: log incidents against actual financial loss</div>
                    <div className="text-[#F59E0B] pl-4 opacity-0 animate-in fade-in fill-mode-forwards duration-300 delay-700">⚡ Exposed service flagged · prioritize remediation</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="row-span-2 p-7 rounded-[32px] bg-white border border-[#E2E8F0] shadow-sm flex flex-col group hover:-translate-y-1 hover:border-[#FF6600]/30 transition-all duration-300 relative">
              <div className="absolute top-5 right-5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEF9C3] border border-[#FEF08A] text-[#854D0E] text-xs font-bold font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EAB308]" />
                Loss Trend Prediction
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#FF6600]/10 border border-[#FF6600]/15 flex items-center justify-center text-[#FF6600] mb-5">
                <Cpu size={22} />
              </div>
              <h3 className="font-display text-xl font-bold mb-2.5">Financial Risk Modeling</h3>
              <p className="text-[15px] text-[#475569] leading-relaxed">Stop guessing the stakes. Our financial modeling engine calculates the exact monetary value of your cyber risks based on live telemetry and asset criticality.</p>

              <LiveGrid />
            </div>

            <div className="p-7 rounded-[32px] bg-white border border-[#E2E8F0] shadow-sm group hover:-translate-y-1 hover:border-[#FF6600]/30 transition-all duration-300 relative">
              <div className="absolute top-5 right-5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DBEAFE] border border-[#BFDBFE] text-[#1E40AF] text-xs font-bold font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                Node-Based Visualization
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#FF6600]/10 border border-[#FF6600]/15 flex items-center justify-center text-[#FF6600] mb-5">
                <GitBranch size={22} />
              </div>
              <h3 className="font-display text-xl font-bold mb-2.5">Attack Path &amp; Mitigation</h3>
              <p className="text-[15px] text-[#475569] leading-relaxed">Don&apos;t just find vulnerabilities—understand how they connect. Visualize attack paths and execute structured mitigation plans.</p>

              <div className="mt-5 space-y-1.5">
                {[
                  { label: 'api-gw', time: '142ms', width: '100%', bg: 'linear-gradient(90deg, #FF6600, #FF9933)' },
                  { label: 'auth', time: '23ms', width: '40%', bg: 'linear-gradient(90deg, #F59E0B, #FCD34D)', offset: '5%' },
                  { label: 'db-read', time: '67ms', width: '55%', bg: 'linear-gradient(90deg, #10B981, #34D399)', offset: '15%' },
                  { label: 'cache', time: '4ms', width: '20%', bg: 'linear-gradient(90deg, #3B82F6, #93C5FD)', offset: '25%' },
                ].map((trace, i) => (
                  <div key={i} className="flex items-center gap-2 h-7 text-[11px] font-bold font-mono text-[#475569]">
                    <span className="w-20 text-right">{trace.label}</span>
                    <div className="flex-1 h-3 bg-[#E2E8F0] rounded-full relative overflow-hidden">
                      <div className="absolute top-0 h-full rounded-full trace-anim" style={{ width: trace.width, left: trace.offset || 0, background: trace.bg }} />
                    </div>
                    <span className="w-10">{trace.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-7 rounded-[32px] bg-white border border-[#E2E8F0] shadow-sm group hover:-translate-y-1 hover:border-[#FF6600]/30 transition-all duration-300 relative">
              <div className="absolute top-5 right-5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEF9C3] border border-[#FEF08A] text-[#854D0E] text-xs font-bold font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EAB308]" />
                Audit Library
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#FF6600]/10 border border-[#FF6600]/15 flex items-center justify-center text-[#FF6600] mb-5">
                <Bell size={22} />
              </div>
              <h3 className="font-display text-xl font-bold mb-2.5">Streamlined Audits &amp; Reports</h3>
              <p className="text-[15px] text-[#475569] leading-relaxed">Eliminate manual compliance tracking. Centralize your audits, track pending reviews, and generate executive reports from a single workspace.</p>
            </div>

            <div className="lg:col-span-3 p-7 rounded-[32px] bg-white border border-[#E2E8F0] shadow-sm flex flex-col lg:flex-row items-center gap-8 group hover:-translate-y-1 hover:border-[#FF6600]/30 transition-all duration-300">
              <div className="flex-1">
                <div className="w-12 h-12 rounded-xl bg-[#FF6600]/10 border border-[#FF6600]/15 flex items-center justify-center text-[#FF6600] mb-5">
                  <Grid size={22} />
                </div>
                <h3 className="font-display text-xl font-bold mb-2.5">Asset Inventory &amp; Cyber Insurance</h3>
                <p className="text-[15px] text-[#475569] leading-relaxed">Track every piece of your digital infrastructure and explore integrated cyber coverage options—compare and apply for enterprise plans directly through your risk dashboard.</p>
              </div>
              <div className="lg:w-[60%] flex flex-wrap gap-2 pt-2.5">
                {["Critical Assets", "Dollar Values", "Compliance Tags", "Coverage Options", "Zero Deductible", "Quotes", "Compare", "Apply"].map((item) => (
                  <span key={item} className="px-3 py-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[13px] font-medium text-[#475569] hover:border-[#FF6600] hover:bg-[#FF6600]/10 hover:text-[#FF6600] cursor-default transition-all">{item}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16">
            <div className="reveal">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FF6600]/20 bg-[#FF6600]/10 text-[#FF6600] text-xs font-bold uppercase tracking-widest font-mono mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6600]" />
                How it works
              </div>
            </div>
            <h2 className="font-display font-medium text-[26px] md:text-4xl leading-[1.12] tracking-tight mb-3 reveal" style={{ transitionDelay: '0.1s' }}>
              From raw signals to <span className="text-gradient">prioritized mitigations</span>
            </h2>
            <p className="text-base text-[#475569] leading-relaxed max-w-[560px] reveal" style={{ transitionDelay: '0.18s' }}>
              Connect your stack, normalize findings, quantify impact, then route actions to the right owners.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 stagger-scale">
              {[
                {
                  title: '1) Ingest',
                  body: 'Pull metrics, logs, and traces from your stack into a single unified model.',
                  icon: <Database size={22} />,
                },
                {
                  title: '2) Correlate',
                  body: 'Link symptoms to root cause with context from topology, deploys, and ownership.',
                  icon: <Search size={22} />,
                },
                {
                  title: '3) Execute',
                  body: 'Generate a plan, assign owners, and track closure with live completion visibility.',
                  icon: <CheckCircle2 size={22} />,
                },
              ].map((s) => (
                <div
                  key={s.title}
                  className="p-7 rounded-[32px] bg-white border border-[#E2E8F0] shadow-sm group hover:-translate-y-1 hover:border-[#FF6600]/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FF6600]/10 border border-[#FF6600]/15 flex items-center justify-center text-[#FF6600] mb-5">
                    {s.icon}
                  </div>
                  <h3 className="font-display text-xl font-bold mb-2.5">{s.title}</h3>
                  <p className="text-[15px] text-[#475569] leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="h-[1px] bg-gradient-to-r from-transparent via-[#E2E8F0] to-transparent max-w-[960px] mx-auto" />

      <section id="platform" className="py-[100px] bg-[#F8F9FA] border-y border-[#E2E8F0] relative">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="reveal">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FF6600]/20 bg-[#FF6600]/10 text-[#FF6600] text-xs font-bold uppercase tracking-widest font-mono mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6600]" />
                Under the hood
              </div>
            </div>
            <h2 className="font-display font-medium text-[26px] md:text-4xl leading-[1.12] tracking-tight mb-3 reveal" style={{ transitionDelay: '0.1s' }}>
              From signal to<br /><span className="text-gradient">resolution in seconds</span>
            </h2>
            <p className="text-base text-[#475569] leading-relaxed mb-10 reveal" style={{ transitionDelay: '0.18s' }}>Signalis collapses the gap between detection and action. Our engine correlates, ranks, and routes every alert to the right team automatically.</p>
          </div>

          <div className="reveal-right" style={{ transitionDelay: '0.18s' }}>
            <div className="bg-white border border-[#E2E8F0] rounded-[32px] overflow-hidden shadow-2xl lg:rotate-[-4deg] lg:hover:rotate-0 transition-all duration-500 perspective-[1200px]">
              <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-5 py-3.5 flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                <span className="font-mono text-xs font-bold text-[#475569] ml-2">signalis · production</span>
                <div className="ml-auto flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#FF6600] shadow-[0_0_0_3px_rgba(255,102,0,0.15),0_0_12px_rgba(255,102,0,0.4)] animate-pulse" />
                  <span className="font-mono text-xs font-bold text-[#FF6600]">LIVE</span>
                </div>
              </div>
              <div className="grid grid-cols-3 bg-[#E2E8F0] gap-px">
                {[
                  { val: '2.1ms', label: 'P99 Latency', className: 'text-gradient' },
                  { val: '99.98%', label: 'Uptime', style: { color: '#10B981' } as React.CSSProperties },
                  { val: '0', label: 'Open P1s', style: { color: '#FF6600' } as React.CSSProperties },
                ].map((m, i) => (
                  <div key={i} className="bg-white px-5 py-4">
                    <div className={`font-display text-[22px] font-bold tracking-tight ${m.className || ''}`} style={m.style}>{m.val}</div>
                    <div className="text-[11px] font-bold text-[#475569] uppercase tracking-wider mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
              <div className="p-5 bg-white">
                <div className="text-[11px] font-bold text-[#475569] font-mono uppercase tracking-wider mb-3 leading-none">Request rate · 24h</div>
                <div className="flex items-end gap-1 h-20">
                  {dashBars.map((h, i) => (
                    <div key={i} className="flex-1 rounded-t animate-in slide-in-from-bottom duration-500 fill-mode-forwards" style={{ height: `${h}%`, animationDelay: `${i * 0.04}s`, background: i % 2 === 0 ? 'linear-gradient(to top, rgba(255,102,0,0.6), rgba(255,102,0,0.2))' : 'linear-gradient(to top, rgba(245,158,11,0.5), rgba(245,158,11,0.1))' }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="metrics" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E2E8F0] border border-[#E2E8F0] rounded-[32px] overflow-hidden stagger-up">
            {[
              { val: 850, suffix: 'B+', label: 'Events processed daily', spark: [30, 45, 60, 55, 70, 65, 80, 75, 90, 85, 95, 88, 92] },
              { val: 2, suffix: 'ms', label: 'Median detection time', spark: [80, 75, 65, 70, 55, 60, 45, 50, 35, 40, 30, 28, 25] },
              { val: 99.99, suffix: '%', label: 'Platform availability', spark: [90, 92, 91, 93, 95, 94, 96, 95, 97, 96, 98, 97, 99], isFloat: true },
              { val: 12, suffix: 'K+', label: 'Engineers on platform', spark: [20, 28, 35, 42, 50, 48, 58, 65, 72, 70, 80, 85, 95] },
            ].map((m, i) => (
              <div key={i} className="p-8 bg-white relative">
                <div className="font-display font-bold text-4xl leading-none text-[#FF6600]">
                  <Counter target={m.val} isFloat={m.isFloat} />{m.suffix}
                </div>
                <div className="text-[15px] font-bold text-[#0F172A] mt-3 tracking-tight">{m.label}</div>
                <div className="mt-4 flex items-end gap-[3px] h-8">
                  {m.spark.map((v, j) => (
                    <div
                      key={j}
                      className="flex-1 rounded-sm animate-[spark-grow_0.6s_cubic-bezier(.16,1,.3,1)_forwards] origin-bottom scale-y-0"
                      style={{ height: `${(v / Math.max(...m.spark)) * 100}%`, animationDelay: `${j * 0.06}s`, background: j === m.spark.length - 1 ? 'linear-gradient(to top, #FF6600, #FF9933)' : 'rgba(255,102,0,0.12)' }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white overflow-hidden">
        <div className="text-center mb-10 reveal">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FF6600]/20 bg-[#FF6600]/10 text-[#FF6600] text-xs font-bold uppercase tracking-widest font-mono mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6600]" />
            What teams say
          </div>
          <h2 className="font-display font-medium text-[26px] md:text-4xl leading-[1.12] tracking-tight reveal" style={{ transitionDelay: '0.1s' }}>
            Loved by <span className="text-gradient">on-call engineers</span>
          </h2>
        </div>

        <div className="relative py-5">
          <div className="absolute inset-y-0 left-0 w-[120px] z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-[120px] z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />
          <div className="flex gap-6 testimonial-track-anim w-max px-6">
            {[
              { name: 'Sarah L.', role: 'Staff SRE · Stripe', text: "Signalis cut our MTTR from 45 minutes to under 3. The AI root-cause analysis is genuinely magic — it spots patterns we'd never connect manually.", img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=96&h=96&fit=crop&auto=format' },
              { name: 'Marcus R.', role: 'Platform Eng · Linear', text: 'We migrated from Datadog in a weekend. Same coverage, 60% less cost, and the UX is miles ahead. Our on-call rotation actually enjoys using it now.', img: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=96&h=96&fit=crop&auto=format' },
              { name: 'Anika K.', role: 'VP Eng · Notion', text: 'The predictive alerts gave us a 20-minute heads-up before our biggest outage of the year. We fixed it silently. Customers never noticed.', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=96&h=96&fit=crop&auto=format' },
              { name: 'Tariq N.', role: 'Infrastructure Lead · Railway', text: 'OpenTelemetry support is first-class. We send data from 200+ microservices and the correlation engine just works. No config, no fiddling.', img: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=96&h=96&fit=crop&auto=format' },
              { name: 'Sarah L.', role: 'Staff SRE · Stripe', text: "Signalis cut our MTTR from 45 minutes to under 3. The AI root-cause analysis is genuinely magic — it spots patterns we'd never connect manually.", img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=96&h=96&fit=crop&auto=format' },
              { name: 'Marcus R.', role: 'Platform Eng · Linear', text: 'We migrated from Datadog in a weekend. Same coverage, 60% less cost, and the UX is miles ahead. Our on-call rotation actually enjoys using it now.', img: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=96&h=96&fit=crop&auto=format' },
            ].map((t, i) => (
              <div key={i} className="w-[360px] flex-shrink-0 p-8 rounded-[24px] bg-white border border-[#E2E8F0] shadow-sm hover:border-[#FF6600] hover:shadow-orange-500/10 hover:-translate-y-1 transition-all duration-300">
                <div className="flex gap-0.5 mb-4 text-[#F59E0B]">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-base text-[#0F172A] leading-relaxed mb-7">{t.text}</p>
                <div className="flex items-center gap-3.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.img} className="w-11 h-11 rounded-full border-2 border-white shadow-md object-cover" alt={t.name} />
                  <div>
                    <div className="font-bold text-[15px]">{t.name}</div>
                    <div className="text-xs text-[#475569]">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[960px] mx-auto px-8">
          <div className="p-[64px_40px] rounded-[32px] bg-white border border-[#E2E8F0] text-center shadow-xl shadow-black/5 relative overflow-hidden reveal-scale">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#FF6600] to-[#FF9933]" />
            <h2 className="font-display font-bold text-3xl md:text-[42px] leading-[1.12] tracking-tight mb-4">Ready to see these features <br /><span className="text-gradient">in your own stack?</span></h2>
            <p className="text-base text-[#475569] leading-relaxed mb-8 max-w-[460px] mx-auto">Start free in minutes. No credit card. No agent install. Just clarity.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-8 py-3.5 rounded-xl bg-[#FF6600] text-white font-bold text-base shadow-lg shadow-[#FF6600]/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all">Start Free Trial</button>
              <button className="px-8 py-3.5 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] font-bold text-base hover:border-[#FF6600] transition-all">Book a demo</button>
            </div>
            <div className="mt-5 text-[13px] font-medium text-[#94A3B8]">Free 14-day Pro trial included · Connects in 5 minutes</div>
          </div>
        </div>
      </section>

      <footer className="py-[64px_32px] bg-[#F8F9FA] border-t border-[#E2E8F0] pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 stagger-up">
            <div className="lg:col-span-1">
              <div className="font-display font-extrabold text-xl text-[#0F172A] mb-4">Signalis</div>
              <p className="text-[15px] text-[#475569] leading-relaxed max-w-[280px]">Full-stack observability for the teams who keep the internet running.</p>
            </div>
            {['Product', 'Company', 'Developers'].map(col => (
              <div key={col}>
                <h5 className="text-[13px] font-bold tracking-widest uppercase text-[#0F172A] mb-5">{col}</h5>
                <ul className="flex flex-col gap-3 font-medium text-[15px] text-[#475569]">
                  {col === 'Product' && ['Features', 'Integrations', 'Pricing', 'Changelog'].map(link => <li key={link}><a href="#" className="hover:text-[#FF6600] transition-all">{link}</a></li>)}
                  {col === 'Company' && ['About', 'Blog', 'Careers', 'Contact'].map(link => <li key={link}><a href="#" className="hover:text-[#FF6600] transition-all">{link}</a></li>)}
                  {col === 'Developers' && ['Documentation', 'API Reference', 'GitHub'].map(link => <li key={link}><a href="#" className="hover:text-[#FF6600] transition-all">{link}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-[#CBD5E1] flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-medium text-[#475569] reveal">
            <div>© {new Date().getFullYear()} Signalis, Inc. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
