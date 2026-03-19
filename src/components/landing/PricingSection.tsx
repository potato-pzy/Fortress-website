"use client";

import React from 'react';

export type PricingSectionProps = {
  isAnnual: boolean;
  setIsAnnual: (next: boolean) => void;
};

export function PricingSection({ isAnnual, setIsAnnual }: PricingSectionProps) {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="pricing__header">
          <div className="reveal">
            <div className="section-tag"><span className="section-tag-dot"></span>Pricing</div>
          </div>
          <h2 className="section-title reveal" data-delay="1">
            Transparent, <span className="text-gradient">usage-based</span> pricing
          </h2>
          <p className="section-sub reveal" data-delay="2">
            No surprises. Pay for what you use. Scale from startup to enterprise on the same platform.
          </p>
          <div className="pricing__toggle reveal" data-delay="3">
            <span>Monthly</span>
            <div className={`pricing__toggle-switch ${isAnnual ? 'active' : ''}`} onClick={() => setIsAnnual(!isAnnual)}>
              <div className="pricing__toggle-thumb"></div>
            </div>
            <span>Annual <span className="pricing__save">Save 20%</span></span>
          </div>
        </div>

        <div className="pricing__cards stagger-scale">
          <div className="pricing-card pricing-card--free reveal-child">
            <div className="pricing-card__topbar"></div>
            <div className="pricing-card__name">Starter</div>
            <div className="pricing-card__desc">For indie engineers and small projects just getting started.</div>
            <div className="pricing-card__price">
              <span className="pricing-card__amount">$0</span>
              <span className="pricing-card__period">/ month</span>
            </div>
            <div className="pricing-card__divider"></div>
            <div className="pricing-card__features">
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                10B events / month
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                3 services
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                7-day data retention
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--no" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M6 12l6-6M12 12L6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                <span style={{ color: 'var(--dim)' }}>AI anomaly detection</span>
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--no" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M6 12l6-6M12 12L6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                <span style={{ color: 'var(--dim)' }}>SLA guarantees</span>
              </div>
            </div>
            <button className="btn-plan btn-plan-ghost">Get started free</button>
          </div>

          <div className="pricing-card pricing-card--pro reveal-child">
            <div className="pricing-card__topbar"></div>
            <div className="pricing-card__badge">Most Popular</div>
            <div className="pricing-card__name">Pro</div>
            <div className="pricing-card__desc">For growing teams who need AI-powered observability at scale.</div>
            <div className="pricing-card__price">
              <span className="pricing-card__amount">{isAnnual ? '$71' : '$89'}</span>
              <span className="pricing-card__period">/ seat / mo</span>
            </div>
            <div className="pricing-card__divider"></div>
            <div className="pricing-card__features">
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Unlimited events
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Unlimited services
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                90-day retention
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                AI anomaly detection
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Predictive alerts
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                99.99% SLA
              </div>
            </div>
            <button className="btn-plan btn-plan-primary">Start Pro trial</button>
          </div>

          <div className="pricing-card pricing-card--ent reveal-child">
            <div className="pricing-card__topbar"></div>
            <div className="pricing-card__name">Enterprise</div>
            <div className="pricing-card__desc">Custom infrastructure, dedicated support, and compliance.</div>
            <div className="pricing-card__price">
              <span className="pricing-card__amount" style={{ fontSize: '36px' }}>Custom</span>
            </div>
            <div className="pricing-card__divider"></div>
            <div className="pricing-card__features">
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Everything in Pro
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Dedicated infra
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                SOC2 / HIPAA
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                24/7 dedicated support
              </div>
              <div className="pricing-card__feature">
                <svg className="pricing-card__check pricing-card__check--ok" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.2" opacity="0.3" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Custom SLA
              </div>
            </div>
            <button className="btn-plan btn-plan-ghost">Talk to sales</button>
          </div>
        </div>
      </div>
    </section>
  );
}

