"use client";

import React, { useState } from "react";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
export const faqs = [
  {
    q: "Can I switch plans at any time?",
    a: "Yes. You can upgrade, downgrade, or cancel your plan at any time from your account settings. Upgrades take effect immediately; downgrades apply at the end of the current billing cycle.",
  },
  {
    q: "What counts as an 'asset'?",
    a: "An asset is any network-connected entity you want Risknox to monitor — servers, containers, cloud services, domains, endpoints, or third-party SaaS integrations.",
  },
  {
    q: "Is there a free trial for Pro?",
    a: "Yes. Every Pro account comes with a 14-day free trial, no credit card required. You get full access to all Pro features during the trial.",
  },
  {
    q: "How does annual billing work?",
    a: "When you switch to annual billing you pay for 12 months upfront and receive a 20% discount compared to monthly pricing. You can pay by card or invoice.",
  },
  {
    q: "Do you offer discounts for startups or nonprofits?",
    a: "Yes — we offer a 50% discount for qualifying early-stage startups and registered nonprofits. Reach out via our contact page and include proof of eligibility.",
  },
  {
    q: "What compliance certifications does Risknox hold?",
    a: "Risknox is SOC 2 Type II certified and GDPR compliant. Enterprise customers can also access HIPAA-ready and ISO 27001 deployment configurations.",
  },
];

/* ─────────────────────────────────────────
   FAQ ITEM
───────────────────────────────────────── */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(0,0,0,.07)", overflow: "hidden" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          padding: "22px 0",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          fontFamily: "'Bricolage Grotesque', sans-serif",
          fontSize: "17px",
          fontWeight: 600,
          color: "var(--text)",
          letterSpacing: "-0.02em",
        }}
      >
        <span>{q}</span>
        <span
          style={{
            flexShrink: 0,
            width: "28px",
            height: "28px",
            border: "1px solid",
            borderColor: open ? "rgba(255,102,0,.35)" : "rgba(0,0,0,.1)",
            borderRadius: "8px",
            display: "grid",
            placeItems: "center",
            color: open ? "var(--primary)" : "var(--muted)",
            background: open ? "rgba(255,102,0,.06)" : "transparent",
            transition: "all .2s",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div
        style={{
          maxHeight: open ? "300px" : "0",
          overflow: "hidden",
          transition: "max-height .4s cubic-bezier(.16,1,.3,1)",
        }}
      >
        <p style={{ fontSize: "15px", color: "var(--muted)", lineHeight: 1.7, paddingBottom: "22px" }}>
          {a}
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   SECTION
───────────────────────────────────────── */
export function FaqSection() {
  return (
    <section style={{ padding: "80px 0" }}>
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.6fr",
            gap: "80px",
            alignItems: "start",
          }}
        >
          {/* Left column — heading + CTA */}
          <div>
            <div className="reveal">
              <div className="section-tag" style={{ marginBottom: "20px" }}>
                <span className="section-tag-dot" />
                FAQ
              </div>
            </div>
            <h2 className="section-title reveal" data-delay="1" style={{ maxWidth: "280px" }}>
              Questions about{" "}
              <span className="text-gradient">pricing</span>
            </h2>
            <p className="section-sub reveal" data-delay="2" style={{ marginTop: "12px" }}>
              Can&apos;t find what you&apos;re looking for?{" "}
              <a href="mailto:support@risknox.io" style={{ color: "var(--primary)", fontWeight: 600 }}>
                Contact us
              </a>
              .
            </p>

            {/* CTA card */}
            <div
              className="reveal"
              data-delay="3"
              style={{
                marginTop: "40px",
                padding: "28px",
                borderRadius: "20px",
                background:
                  "linear-gradient(145deg, rgba(255,102,0,.06) 0%, rgba(255,255,255,.9) 50%, rgba(255,153,77,.04) 100%)",
                border: "1px solid rgba(255,102,0,.25)",
                backdropFilter: "blur(16px)",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "12px",
                  background: "var(--primary-dim)",
                  border: "1px solid rgba(255,102,0,.2)",
                  display: "grid",
                  placeItems: "center",
                  marginBottom: "16px",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                    stroke="var(--primary)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "17px",
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  marginBottom: "8px",
                  color: "var(--text)",
                }}
              >
                Talk to a risk expert
              </div>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--muted)",
                  lineHeight: 1.6,
                  marginBottom: "20px",
                }}
              >
                Book a 30-minute call with our team to find the right plan for your organization.
              </p>
              <button
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center", borderRadius: "12px" }}
              >
                Book a demo
              </button>
            </div>
          </div>

          {/* Right column — accordion */}
          <div className="reveal" data-delay="1">
            {faqs.map((f) => (
              <FAQItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
