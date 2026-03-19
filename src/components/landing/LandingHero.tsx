"use client";

import React from 'react';

export function LandingHero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg">
        <div
          data-us-project="lFqI94GW0JcxJNk1NH4n"
          data-us-scale="1"
          data-us-dpi="1.5"
          data-us-fps="60"
          data-us-lazyload="true"
          data-us-production="true"
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        ></div>
      </div>
      <div className="hero__overlay"></div>

      <div className="orb orb--1"></div>
      <div className="orb orb--2"></div>

      <div className="hero__content reveal">
        <div className="hero__badge">
          <div className="glow-dot"></div>
          <span className="hero__badge-new">New</span>
          Integrated Cyber Insurance Marketplace &rarr;
        </div>
        <h1 className="hero__title">
          Unify Cyber Risk.<br />
          Quantify Business Impact.
        </h1>
        <p className="hero__sub">
          Stop managing enterprise security across fragmented spreadsheets. Fortress translates raw vulnerabilities into financial intelligence and orchestrates your security operations in one single pane of glass.
        </p>
        <div className="hero__actions">
          <button className="btn-hero-primary">
            Start Your Assessment
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button className="btn-hero-ghost">
            Explore the Platform
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>

      <div className="hero__stats reveal" data-delay="4">
        <div className="hero__stat">
          <div className="hero__stat-value" data-count="3.45">0</div>
          <div className="hero__stat-label">Monitored Asset Value ($M+)</div>
        </div>
        <div className="hero__stat">
          <div className="hero__stat-value"><span data-count="0">0</span></div>
          <div className="hero__stat-label">Open Critical Vulnerabilities</div>
        </div>
        <div className="hero__stat">
          <div className="hero__stat-value"><span data-count="1">0</span> Cr</div>
          <div className="hero__stat-label">Cyber Coverage Options</div>
        </div>
        <div className="hero__stat">
          <div className="hero__stat-value"><span data-count="100">0</span>%</div>
          <div className="hero__stat-label">Audit Traceability</div>
        </div>
      </div>
    </section>
  );
}

