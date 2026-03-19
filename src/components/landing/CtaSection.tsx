"use client";
import React from 'react';

export type CtaSectionProps = {
  ctaParticles: React.CSSProperties[];
};

export function CtaSection({ ctaParticles }: CtaSectionProps) {
  return (
    <section className="cta-section">
      <div className="container-sm">
        <div className="cta-panel noise-glass reveal-scale">
          <div className="cta-ring cta-ring--1"></div>
          <div className="cta-ring cta-ring--2"></div>
          <div className="cta-ring cta-ring--3"></div>
          <div className="particles">
            {ctaParticles.map((p, i) => (
              <div key={i} className="particle" style={p} />
            ))}
          </div>
          <h2 className="cta-panel__title">
            Your infrastructure is talking.<br />
            <span className="text-gradient">Start listening.</span>
          </h2>
          <p className="cta-panel__sub">Start free in minutes. No credit card. No agent install. Just clarity.</p>
          <div className="cta-panel__actions">
            <button className="btn btn-primary btn-lg">
              Start for free
              <svg className="btn-icon" viewBox="0 0 18 18" fill="none"><path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button className="btn btn-ghost btn-lg">Book a demo</button>
          </div>
          <div className="cta-panel__note">Free 14-day Pro trial included &middot; No credit card required</div>
        </div>
      </div>
    </section>
  );
}
