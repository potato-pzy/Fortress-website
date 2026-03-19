"use client";

import React, { useState, useEffect } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useNoiseTexture } from "@/hooks/useNoiseTexture";
import { LandingStyles } from "@/components/landing/LandingStyles";

import { FooterSection } from "@/components/FooterSection";
import { FaqSection } from "@/components/landing/FaqSection";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const plans = [
  {
    id: "starter",
    name: "Starter",
    tag: null,
    desc: "For indie engineers and small security teams just getting started.",
    monthly: 0,
    annual: 0,
    period: "/ month",
    cta: "Get started free",
    ctaVariant: "ghost",
    features: [
      { ok: true, text: "Up to 5 assets monitored" },
      { ok: true, text: "Basic CVE scoring" },
      { ok: true, text: "7-day risk history" },
      { ok: true, text: "Weekly digest reports" },
      { ok: false, text: "AI anomaly detection" },
      { ok: false, text: "Predictive risk forecasting" },
      { ok: false, text: "SLA guarantees" },
      { ok: false, text: "Priority support" },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tag: "Most Popular",
    desc: "For growing security teams who need AI-powered risk intelligence at scale.",
    monthly: 89,
    annual: 71,
    period: "/ seat / mo",
    cta: "Start Pro trial",
    ctaVariant: "primary",
    features: [
      { ok: true, text: "Unlimited assets monitored" },
      { ok: true, text: "Advanced CVE & CVSS scoring" },
      { ok: true, text: "90-day risk history" },
      { ok: true, text: "Real-time threat intelligence" },
      { ok: true, text: "AI anomaly detection" },
      { ok: true, text: "Predictive risk forecasting" },
      { ok: true, text: "99.9% uptime SLA" },
      { ok: false, text: "Dedicated support engineer" },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tag: null,
    desc: "Custom infrastructure, compliance tooling, and white-glove onboarding.",
    monthly: null,
    annual: null,
    period: null,
    cta: "Talk to sales",
    ctaVariant: "ghost",
    features: [
      { ok: true, text: "Everything in Pro" },
      { ok: true, text: "Dedicated cloud infrastructure" },
      { ok: true, text: "SOC 2 / ISO 27001 / HIPAA" },
      { ok: true, text: "Unlimited data retention" },
      { ok: true, text: "Custom SLA" },
      { ok: true, text: "24 / 7 dedicated support" },
      { ok: true, text: "On-premise deployment option" },
      { ok: true, text: "Security review & pen-test" },
    ],
  },
];



const comparison = [
  { label: "Assets monitored", starter: "Up to 5", pro: "Unlimited", ent: "Unlimited" },
  { label: "CVE / CVSS scoring", starter: "Basic", pro: "Advanced", ent: "Advanced + custom" },
  { label: "Risk history", starter: "7 days", pro: "90 days", ent: "Unlimited" },
  { label: "AI anomaly detection", starter: "—", pro: "✓", ent: "✓" },
  { label: "Predictive forecasting", starter: "—", pro: "✓", ent: "✓" },
  { label: "Threat intelligence feed", starter: "Weekly", pro: "Real-time", ent: "Real-time + custom" },
  { label: "API access", starter: "Read-only", pro: "Full", ent: "Full + webhooks" },
  { label: "SSO / SAML", starter: "—", pro: "—", ent: "✓" },
  { label: "Audit logs", starter: "—", pro: "30 days", ent: "Unlimited" },
  { label: "SLA", starter: "—", pro: "99.9%", ent: "Custom" },
  { label: "Support", starter: "Community", pro: "Priority email", ent: "Dedicated engineer" },
  { label: "Compliance exports", starter: "—", pro: "SOC 2", ent: "SOC 2, HIPAA, ISO 27001" },
];

/* ─────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────── */
function CheckIcon({ ok }: { ok: boolean }) {
  if (ok) {
    return (
      <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" />
        <path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className="pricing-card__check pricing-card__check--no" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" />
      <path d="M6 12l6-6M12 12L6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  useNoiseTexture();
  useScrollReveal();

  // Card tilt + magnetic buttons
  useEffect(() => {
    const timer = setTimeout(() => {
      const cards = document.querySelectorAll(".pricing-card") as NodeListOf<HTMLElement>;
      cards.forEach((card) => {
        if (card.querySelector(".pricing-card__glow")) return;
        const glow = document.createElement("div");
        glow.className = "pricing-card__glow";
        card.insertBefore(glow, card.firstChild);
        card.addEventListener("mousemove", (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const cx = x / rect.width - 0.5;
          const cy = y / rect.height - 0.5;
          card.style.transform = `perspective(800px) rotateX(${-cy * 5}deg) rotateY(${cx * 5}deg) translateZ(4px)`;
          glow.style.background = `radial-gradient(500px circle at ${x}px ${y}px, rgba(255,102,0,.08), transparent 40%)`;
        });
        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
          glow.style.background = "";
        });
      });

      const btns = document.querySelectorAll(".btn-plan-primary") as NodeListOf<HTMLElement>;
      btns.forEach((btn) => {
        btn.addEventListener("mousemove", (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
          const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
          btn.style.transform = `translate(${x}px, ${y}px)`;
        });
        btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
      });
    }, 120);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LandingStyles />


      {/* Noise SVG */}
      <svg className="noise-filter" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glass-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feBlend in="SourceGraphic" mode="overlay" result="blend" />
            <feComposite in="blend" in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
      </svg>



      {/* ── HERO ── */}
      <section
        style={{
          position: "relative",
          paddingTop: "140px",
          paddingBottom: "80px",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        {/* Orbs */}
        <div className="orb orb--1" />
        <div className="orb orb--2" />

        {/* Dot grid */}
        <div
          className="deco-grid deco-grid--dots"
          style={{ inset: 0, position: "absolute", width: "100%", height: "100%" }}
        />

        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="reveal">
            <div className="section-tag" style={{ margin: "0 auto 20px" }}>
              <span className="section-tag-dot" />
              Pricing
            </div>
          </div>

          <h1
            className="reveal"
            data-delay="1"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 400,
              fontSize: "clamp(38px, 5vw, 68px)",
              letterSpacing: "-0.04em",
              lineHeight: 1.07,
              marginBottom: "18px",
              color: "var(--text)",
            }}
          >
            Transparent,{" "}
            <span className="text-gradient">risk-based</span>{" "}
            pricing
          </h1>

          <p
            className="reveal"
            data-delay="2"
            style={{
              fontSize: "clamp(15px,1.6vw,17px)",
              color: "var(--muted)",
              lineHeight: 1.65,
              maxWidth: "460px",
              margin: "0 auto 32px",
            }}
          >
            No hidden fees. No per-agent surprises. Pay for what you protect and scale 
            seamlessly from startup to enterprise.
          </p>

          {/* Billing toggle */}
          <div className="pricing__toggle reveal" data-delay="3">
            <span>Monthly</span>
            <div
              className={`pricing__toggle-switch ${isAnnual ? "active" : ""}`}
              onClick={() => setIsAnnual(!isAnnual)}
            >
              <div className="pricing__toggle-thumb" />
            </div>
            <span>
              Annual{" "}
              <span className="pricing__save">Save 20%</span>
            </span>
          </div>

          {/* Trust bar */}
          <div
            className="reveal"
            data-delay="4"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "28px",
              marginTop: "28px",
              flexWrap: "wrap",
            }}
          >
            {["No credit card required", "14-day free trial", "Cancel anytime"].map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  fontSize: "13px",
                  color: "var(--muted)",
                  fontWeight: 500,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="rgba(22,163,74,1)" strokeWidth="1.2" opacity="0.4" />
                  <path d="M4 7l2 2 4-4" stroke="rgba(22,163,74,1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING CARDS ── */}
      <section style={{ padding: "0 0 80px", position: "relative" }}>
        <div className="container">
          <div className="pricing__cards stagger-scale">

            {/* STARTER */}
            <div className="pricing-card pricing-card--free reveal-child">
              <div className="pricing-card__topbar" />
              <div className="pricing-card__name">Starter</div>
              <div className="pricing-card__desc">
                {plans[0].desc}
              </div>
              <div className="pricing-card__price">
                <span className="pricing-card__amount">$0</span>
                <span className="pricing-card__period">/ month</span>
              </div>
              <div className="pricing-card__divider" />
              <div className="pricing-card__features">
                {plans[0].features.map((f) => (
                  <div key={f.text} className="pricing-card__feature">
                    <CheckIcon ok={f.ok} />
                    <span style={f.ok ? {} : { color: "var(--dim)" }}>{f.text}</span>
                  </div>
                ))}
              </div>
              <button className="btn-plan btn-plan-ghost">Get started free</button>
            </div>

            {/* PRO */}
            <div className="pricing-card pricing-card--pro reveal-child">
              <div className="pricing-card__topbar" />
              <div className="pricing-card__badge">Most Popular</div>
              <div className="pricing-card__name">Pro</div>
              <div className="pricing-card__desc">{plans[1].desc}</div>
              <div className="pricing-card__price">
                <span className="pricing-card__amount">
                  {isAnnual ? "$71" : "$89"}
                </span>
                <span className="pricing-card__period">/ seat / mo</span>
              </div>
              {isAnnual && (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "12px",
                    color: "var(--primary)",
                    fontWeight: 600,
                    marginTop: "-20px",
                    marginBottom: "8px",
                    fontFamily: "'Space Mono', monospace",
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1v10M10 5l-4-4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Billed $852/seat/year · Save $216
                </div>
              )}
              <div className="pricing-card__divider" />
              <div className="pricing-card__features">
                {plans[1].features.map((f) => (
                  <div key={f.text} className="pricing-card__feature">
                    <CheckIcon ok={f.ok} />
                    <span style={f.ok ? {} : { color: "var(--dim)" }}>{f.text}</span>
                  </div>
                ))}
              </div>
              <button className="btn-plan btn-plan-primary">Start Pro trial</button>
            </div>

            {/* ENTERPRISE */}
            <div className="pricing-card pricing-card--ent reveal-child">
              <div className="pricing-card__topbar" />
              <div className="pricing-card__name">Enterprise</div>
              <div className="pricing-card__desc">{plans[2].desc}</div>
              <div className="pricing-card__price">
                <span className="pricing-card__amount" style={{ fontSize: "36px" }}>Custom</span>
              </div>
              <div className="pricing-card__divider" />
              <div className="pricing-card__features">
                {plans[2].features.map((f) => (
                  <div key={f.text} className="pricing-card__feature">
                    <CheckIcon ok={f.ok} />
                    {f.text}
                  </div>
                ))}
              </div>
              <button className="btn-plan btn-plan-ghost">Talk to sales</button>
            </div>

          </div>
        </div>
      </section>

      <div className="section-sep" />

      {/* ── FEATURE COMPARISON TABLE ── */}
      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <div className="reveal">
              <div className="section-tag" style={{ margin: "0 auto 20px" }}>
                <span className="section-tag-dot" />
                Compare plans
              </div>
            </div>
            <h2 className="section-title reveal" data-delay="1">
              Everything you need to{" "}
              <span className="text-gradient">manage risk</span>
            </h2>
            <p className="section-sub reveal" data-delay="2" style={{ margin: "0 auto" }}>
              A detailed breakdown of what's included in every plan.
            </p>
          </div>

          <div
            className="reveal"
            style={{
              borderRadius: "24px",
              border: "1px solid rgba(0,0,0,.08)",
              overflow: "hidden",
              background: "rgba(255,255,255,.9)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 16px 48px rgba(0,0,0,.04)",
            }}
          >
            {/* Table header */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr 1fr 1fr",
                padding: "20px 28px",
                borderBottom: "1px solid rgba(0,0,0,.07)",
                background: "rgba(0,0,0,.015)",
              }}
            >
              <div style={{ fontSize: "12px", fontFamily: "'Space Mono',monospace", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--muted)" }}>
                Feature
              </div>
              {["Starter", "Pro", "Enterprise"].map((p) => (
                <div
                  key={p}
                  style={{
                    textAlign: "center",
                    fontFamily: "'Bricolage Grotesque',sans-serif",
                    fontWeight: 600,
                    fontSize: "15px",
                    color: p === "Pro" ? "var(--primary)" : "var(--text)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {p}
                </div>
              ))}
            </div>

            {/* Table rows */}
            {comparison.map((row, i) => (
              <div
                key={row.label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1fr 1fr",
                  padding: "14px 28px",
                  borderBottom: i < comparison.length - 1 ? "1px solid rgba(0,0,0,.05)" : "none",
                  transition: "background .15s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,102,0,.02)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = ""; }}
              >
                <div style={{ fontSize: "14px", color: "var(--text)", fontWeight: 500, display: "flex", alignItems: "center" }}>
                  {row.label}
                </div>
                {[row.starter, row.pro, row.ent].map((val, vi) => (
                  <div
                    key={vi}
                    style={{
                      textAlign: "center",
                      fontSize: "14px",
                      color: val === "—" ? "rgba(0,0,0,.2)" : val === "✓" ? "rgba(22,163,74,1)" : "var(--text)",
                      fontWeight: val === "✓" ? 700 : 500,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {val === "✓" ? (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="7" fill="rgba(22,163,74,.12)" />
                        <path d="M5 8l2 2 4-4" stroke="rgba(22,163,74,1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : val}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-sep" />

      {/* ── SOCIAL PROOF / METRICS ── */}
      <section style={{ padding: "80px 0", position: "relative", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,102,0,.03) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <div className="reveal">
              <div className="section-tag" style={{ margin: "0 auto 20px" }}>
                <span className="section-tag-dot" />
                Trusted by security teams
              </div>
            </div>
            <h2 className="section-title reveal" data-delay="1">
              Real outcomes,{" "}
              <span className="text-gradient">measurable ROI</span>
            </h2>
          </div>

          <div
            className="stagger-scale"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "1px",
              background: "rgba(0,0,0,.06)",
              border: "1px solid rgba(0,0,0,.06)",
              borderRadius: "24px",
              overflow: "hidden",
            }}
          >
            {[
              { value: "94%", label: "Faster triage", sub: "vs. manual workflows" },
              { value: "3.2×", label: "ROI in 90 days", sub: "average customer" },
              { value: "$2.1M", label: "Avg. breach cost avoided", sub: "per enterprise customer" },
              { value: "99.97%", label: "Platform uptime", sub: "last 12 months" },
            ].map((m) => (
              <div
                key={m.label}
                className="reveal-child"
                style={{
                  padding: "32px 28px",
                  background: "linear-gradient(150deg, rgba(255,102,0,.02) 0%, rgba(255,255,255,.9) 50%, rgba(255,153,77,.02) 100%)",
                  backdropFilter: "blur(24px)",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: "36px",
                    fontWeight: 500,
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                    background: "linear-gradient(135deg, var(--peak), var(--primary))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {m.value}
                </div>
                <div style={{ fontSize: "14px", color: "var(--text)", marginTop: "8px", fontWeight: 500 }}>
                  {m.label}
                </div>
                <div style={{ fontSize: "12px", color: "var(--muted)", marginTop: "4px", fontFamily: "'Space Mono', monospace" }}>
                  {m.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-sep" />

      {/* ── FAQ ── */}
      <FaqSection />


      <div className="section-sep" />

      {/* ── FINAL CTA ── */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-panel reveal">
            {/* Decorative rings */}
            <div className="cta-ring cta-ring--1" />
            <div className="cta-ring cta-ring--2" />
            <div className="cta-ring cta-ring--3" />

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "4px 14px",
                borderRadius: "100px",
                border: "1px solid rgba(255,102,0,.2)",
                background: "var(--primary-dim)",
                fontSize: "12px",
                fontWeight: 700,
                color: "var(--primary)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                fontFamily: "'Space Mono', monospace",
                marginBottom: "20px",
                position: "relative",
                zIndex: 1,
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "var(--primary)",
                }}
              />
              Start free today
            </div>

            <h2 className="cta-panel__title">
              Start protecting your attack surface{" "}
              <span className="text-gradient">in minutes</span>
            </h2>
            <p className="cta-panel__sub">
              Join hundreds of security teams who trust Risknox to quantify and eliminate cyber risk.
            </p>
            <div className="cta-panel__actions">
              <button className="btn btn-primary btn-lg">
                Get started free
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button className="btn btn-ghost btn-lg">Book a demo</button>
            </div>
            <div className="cta-panel__note">No credit card · 14-day Pro trial · Cancel anytime</div>
          </div>
        </div>
      </section>

      <FooterSection />
    </>
  );
}
