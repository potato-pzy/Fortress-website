"use client";

import React, { useState, useEffect } from 'react';

const GridVisual = React.memo(function GridVisual() {
  const [patched, setPatched] = useState<number[]>([]);

  useEffect(() => {
    const order = Array.from({ length: 36 }, (_, i) => i).sort(() => Math.random() - 0.5);
    let index = 0;
    const id = window.setInterval(() => {
      if (index < 36) {
        setPatched(prev => [...prev, order[index]]);
        index++;
      } else {
        setPatched([]);
        index = 0;
      }
    }, 150);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="grid-visual" style={{ height: '100%' }}>
      {Array.from({ length: 36 }).map((_, i) => {
        const isPatched = patched.includes(i);
        return (
          <div 
            key={i} 
            className="grid-visual__cell" 
            style={{ 
              background: isPatched ? 'rgba(40,200,100,.15)' : 'rgba(220,38,38,.15)', 
              borderColor: isPatched ? 'rgba(40,200,100,.3)' : 'rgba(220,38,38,.3)',
              boxShadow: isPatched ? '0 0 12px rgba(40,200,100,.1)' : 'none',
              transition: 'all 0.5s ease-out' 
            }} 
          />
        );
      })}
    </div>
  );
});


export type FeaturesSectionProps = {
  featureParticles: React.CSSProperties[];
  dashBarsHeights: number[];
};

export function FeaturesSection({ featureParticles, dashBarsHeights }: FeaturesSectionProps) {
  return (
    <>
      <section className="features" id="features">
        <div className="particles">
          {featureParticles.map((p, i) => (
            <div key={i} className="particle" style={p} />
          ))}
        </div>
        <div
          className="deco-grid deco-grid--dots"
          style={{
            width: "200px",
            height: "200px",
            top: "40px",
            right: "40px",
            borderRadius: "16px",
          }}
        ></div>
        <div
          className="deco-grid deco-grid--dots"
          style={{
            width: "140px",
            height: "140px",
            bottom: "60px",
            left: "20px",
            borderRadius: "12px",
          }}
        ></div>
        <div className="container">
          <div className="features__header">
            <div className="reveal">
              <div className="section-tag">
                <span className="section-tag-dot"></span>Core Capabilities
              </div>
            </div>
            <h2
              className="section-title text-gradient-h reveal"
              data-delay="1"
            >
              Everything your infrastructure is trying to tell you, quantified.
            </h2>
            <p className="section-sub reveal" data-delay="2">
              One unified view of vulnerabilities, compliance audits, financial
              risks, and asset health.
            </p>
          </div>

          <div className="features__grid stagger-scale">
            <div className="feature-card feature-card--wide reveal-child">
              <div className="feature-status">
                <span className="feature-status__dot"></span>$1,129.0K Est.
                Remediation Cost
              </div>
              <div className="feature-card__icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <div className="feature-card__title">
                Financial Risk Quantification
              </div>
              <div className="feature-card__body">
                Translate technical gaps into boardroom metrics. Compare your
                &quot;Cost of Remediation&quot; directly against the &quot;Cost of Incident&quot; to
                prioritize spending where it matters most.
              </div>
              <div className="feature-card__visual">
                <div className="dash__chart-bars" style={{ height: "48px", padding: "8px 0" }}>
                  {dashBarsHeights.map((h, i) => (
                    <div
                      key={i}
                      className="dash__bar"
                      style={{
                        height: `${h}%`,
                        animationDelay: `${i * 0.06}s`,
                      }}
                    />
                  ))}
                </div>
                <div className="terminal" style={{ marginTop: "16px" }}>
                  <div className="terminal__bar">
                    <div className="terminal__dot terminal__dot--red"></div>
                    <div className="terminal__dot terminal__dot--yellow"></div>
                    <div className="terminal__dot terminal__dot--green"></div>
                  </div>
                  <div className="terminal__line">
                    <span className="terminal__prompt">$</span>
                    <span className="terminal__cmd">
                      {" "}
                      fortress risk model --scope enterprise
                    </span>
                  </div>
                  <div className="terminal__line terminal__out">
                    ✓ Assets valued · $3.45M total exposure
                  </div>
                  <div className="terminal__line terminal__out">
                    ✓ Critical vulns · 0 open (baseline stable)
                  </div>
                  <div className="terminal__line terminal__out">
                    ⚡ Top gap: patch mgmt · Incident cost: $1.8M
                  </div>
                  <div className="terminal__line terminal__out">
                    → Recommended: remediate in 21d · Cost: $1.129M
                  </div>
                </div>
              </div>
            </div>

            <div className="feature-card feature-card--tall reveal-child">
              <div className="feature-status feature-status--warn">
                <span className="feature-status__dot"></span>20 Total Mitigations
              </div>
              <div className="feature-card__icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <div className="feature-card__title">Live Mitigation Planning</div>
              <div className="feature-card__body">
                Bridge the gap between detection and resolution. Assign specific
                mitigation tasks, track estimated effort timelines, and monitor
                high-criticality gaps in real-time.
              </div>
              <div
                className="feature-card__visual"
                style={{ marginTop: "20px", minHeight: 0 }}
              >
                <GridVisual />
              </div>
              <div
                style={{
                  marginTop: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    background: "rgba(0,0,0,.02)",
                    border: "1px solid rgba(0,0,0,.04)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: "#FF5F57",
                        flexShrink: 0,
                      }}
                    ></span>
                    <span
                      style={{ fontSize: "13px", color: "var(--text)" }}
                    >
                      Patch internet-facing gateway
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "11px",
                      fontFamily: "'Space Mono',monospace",
                      color: "rgba(220,38,38,1)",
                      fontWeight: 600,
                    }}
                  >
                    P0 · 3d
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    background: "rgba(0,0,0,.02)",
                    border: "1px solid rgba(0,0,0,.04)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: "#FEBC2E",
                        flexShrink: 0,
                      }}
                    ></span>
                    <span
                      style={{ fontSize: "13px", color: "var(--text)" }}
                    >
                      Enable SSO + enforce MFA
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "11px",
                      fontFamily: "'Space Mono',monospace",
                      color: "rgba(217,119,6,1)",
                      fontWeight: 600,
                    }}
                  >
                    P1 · 7d
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    background: "rgba(0,0,0,.02)",
                    border: "1px solid rgba(0,0,0,.04)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: "#FEBC2E",
                        flexShrink: 0,
                      }}
                    ></span>
                    <span
                      style={{ fontSize: "13px", color: "var(--text)" }}
                    >
                      Close exposed admin ports
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "11px",
                      fontFamily: "'Space Mono',monospace",
                      color: "rgba(217,119,6,1)",
                      fontWeight: 600,
                    }}
                  >
                    P1 · 10d
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    background: "rgba(0,0,0,.02)",
                    border: "1px solid rgba(0,0,0,.04)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: "#28C840",
                        flexShrink: 0,
                      }}
                    ></span>
                    <span
                      style={{ fontSize: "13px", color: "var(--text)" }}
                    >
                      Roll out dependency scanning
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "11px",
                      fontFamily: "'Space Mono',monospace",
                      color: "rgba(22,163,74,1)",
                      fontWeight: 600,
                    }}
                  >
                    done
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    background: "rgba(0,0,0,.02)",
                    border: "1px solid rgba(0,0,0,.04)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: "#28C840",
                        flexShrink: 0,
                      }}
                    ></span>
                    <span
                      style={{ fontSize: "13px", color: "var(--text)" }}
                    >
                      SEBI-CSCRF evidence uploaded
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "11px",
                      fontFamily: "'Space Mono',monospace",
                      color: "rgba(22,163,74,1)",
                      fontWeight: 600,
                    }}
                  >
                    done
                  </span>
                </div>
              </div>
              <div
                style={{
                  marginTop: "auto",
                  paddingTop: "16px",
                  borderTop: "1px solid rgba(0,0,0,.05)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "6px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      color: "var(--muted)",
                      fontFamily: "'Space Mono',monospace",
                      fontWeight: 600,
                    }}
                  >
                    Plan completion
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "var(--primary)",
                      fontFamily: "'Space Mono',monospace",
                      fontWeight: 700,
                    }}
                  >
                    62%
                  </span>
                </div>
                <div
                  style={{
                    height: "4px",
                    borderRadius: "2px",
                    background: "rgba(0,0,0,.05)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "62%",
                      height: "100%",
                      borderRadius: "2px",
                      background:
                        "linear-gradient(90deg,var(--accent),var(--primary))",
                    }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="feature-card reveal-child">
              <div className="feature-status feature-status--info">
                <span className="feature-status__dot"></span>10 Critical Assets
                Monitored
              </div>
              <div className="feature-card__icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="6" cy="6" r="3" />
                  <circle cx="18" cy="6" r="3" />
                  <circle cx="12" cy="18" r="3" />
                  <path d="M6 9v3m0 0c0 3.314 2.686 6 6 6m-6-6h12m0 0V9m0 3c0 3.314-2.686 6-6 6" />
                </svg>
              </div>
              <div className="feature-card__title">Granular Asset Inventory</div>
              <div className="feature-card__body">
                Track every piece of your digital infrastructure. Assign specific
                dollar values, criticality levels, and compliance requirements to
                individual network and data assets.
              </div>
              <div
                className="feature-card__visual"
                style={{ marginTop: "20px" }}
              >
                <div className="trace-diagram">
                  <div className="trace-row">
                    <span className="trace-label">db-prod</span>
                    <div className="trace-bar-wrap">
                      <div className="trace-bar trace-bar--api"></div>
                    </div>
                    <span className="trace-time">$1.2M</span>
                  </div>
                  <div className="trace-row">
                    <span className="trace-label">pii-s3</span>
                    <div className="trace-bar-wrap">
                      <div className="trace-bar trace-bar--auth"></div>
                    </div>
                    <span className="trace-time">$820K</span>
                  </div>
                  <div className="trace-row">
                    <span className="trace-label">vpn</span>
                    <div className="trace-bar-wrap">
                      <div className="trace-bar trace-bar--db"></div>
                    </div>
                    <span className="trace-time">$540K</span>
                  </div>
                  <div className="trace-row">
                    <span className="trace-label">k8s</span>
                    <div className="trace-bar-wrap">
                      <div className="trace-bar trace-bar--cache"></div>
                    </div>
                    <span className="trace-time">$430K</span>
                  </div>
                  <div className="trace-row">
                    <span className="trace-label">erp</span>
                    <div className="trace-bar-wrap">
                      <div className="trace-bar trace-bar--render"></div>
                    </div>
                    <span className="trace-time">$310K</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="feature-card reveal-child">
              <div className="feature-status feature-status--warn">
                <span className="feature-status__dot"></span>Zero Deductible
                Plans
              </div>
              <div className="feature-card__icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </div>
              <div className="feature-card__title">
                Cyber Insurance Marketplace
              </div>
              <div className="feature-card__body">
                The industry&apos;s first integrated risk-transfer portal. Explore,
                compare, and apply for enterprise cyber insurance plans directly
                through your risk dashboard.
              </div>
              <div
                className="feature-card__visual"
                style={{ marginTop: "20px" }}
              >
                <div className="forecast-chart">
                  <svg viewBox="0 0 300 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient
                        id="forecastGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="rgba(255,102,0,.2)"
                        />
                        <stop
                          offset="100%"
                          stopColor="rgba(255,102,0,0)"
                        />
                      </linearGradient>
                    </defs>
                    <rect
                      x="10"
                      y="14"
                      width="280"
                      height="20"
                      rx="6"
                      fill="rgba(0,0,0,.03)"
                      stroke="rgba(0,0,0,.06)"
                    />
                    <rect
                      x="10"
                      y="40"
                      width="280"
                      height="20"
                      rx="6"
                      fill="rgba(0,0,0,.03)"
                      stroke="rgba(0,0,0,.06)"
                    />
                    <rect
                      x="10"
                      y="66"
                      width="280"
                      height="20"
                      rx="6"
                      fill="rgba(0,0,0,.03)"
                      stroke="rgba(0,0,0,.06)"
                    />
                    <rect
                      x="12"
                      y="16"
                      width="0"
                      height="16"
                      rx="5"
                      fill="url(#forecastGrad)"
                    >
                      <animate
                        attributeName="width"
                        from="0"
                        to="190"
                        dur="1s"
                        fill="freeze"
                        calcMode="spline"
                        keySplines="0.16 1 0.3 1"
                        keyTimes="0;1"
                      />
                    </rect>
                    <rect
                      x="12"
                      y="42"
                      width="0"
                      height="16"
                      rx="5"
                      fill="rgba(255,102,0,.12)"
                    >
                      <animate
                        attributeName="width"
                        from="0"
                        to="240"
                        dur="1s"
                        begin="0.2s"
                        fill="freeze"
                        calcMode="spline"
                        keySplines="0.16 1 0.3 1"
                        keyTimes="0;1"
                      />
                    </rect>
                    <rect
                      x="12"
                      y="68"
                      width="0"
                      height="16"
                      rx="5"
                      fill="rgba(0,0,0,.06)"
                    >
                      <animate
                        attributeName="width"
                        from="0"
                        to="140"
                        dur="1s"
                        begin="0.4s"
                        fill="freeze"
                        calcMode="spline"
                        keySplines="0.16 1 0.3 1"
                        keyTimes="0;1"
                      />
                    </rect>
                    <text
                      x="16"
                      y="28"
                      fill="rgba(9,9,15,.75)"
                      fontSize="9"
                      fontFamily="Space Mono, monospace"
                    >
                      Plan A · Coverage ₹1 Cr · Deductible ₹0
                    </text>
                    <text
                      x="16"
                      y="54"
                      fill="rgba(9,9,15,.75)"
                      fontSize="9"
                      fontFamily="Space Mono, monospace"
                    >
                      Plan B · Coverage ₹75L · Deductible ₹5L
                    </text>
                    <text
                      x="16"
                      y="80"
                      fill="rgba(9,9,15,.55)"
                      fontSize="9"
                      fontFamily="Space Mono, monospace"
                    >
                      Plan C · Coverage ₹50L · Deductible ₹10L
                    </text>
                  </svg>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "6px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "'Space Mono',monospace",
                      color: "var(--muted)",
                    }}
                  >
                    quotes
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "'Space Mono',monospace",
                      color: "rgba(217,119,6,1)",
                      fontWeight: 600,
                    }}
                  >
                    compare in 1 view
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "'Space Mono',monospace",
                      color: "var(--muted)",
                    }}
                  >
                    apply
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <div className="reveal">
              <div className="section-tag">
                <span className="section-tag-dot"></span>How it works
              </div>
            </div>
            <h3 className="section-title text-gradient-h reveal" data-delay="1">
              From raw signals to prioritized mitigations.
            </h3>
            <p className="section-sub reveal" data-delay="2">
              Connect your stack, normalize findings, quantify impact, then turn
              the plan into tracked actions.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-3 stagger-scale">
              <div className="feature-card reveal-child">
                <div className="feature-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                    <path d="M7 4v16" opacity=".35" />
                    <path d="M12 4v16" opacity=".35" />
                    <path d="M17 4v16" opacity=".35" />
                  </svg>
                </div>
                <div className="feature-card__title">1) Ingest</div>
                <div className="feature-card__body">
                  Pull data from scanners, cloud, IAM, and CMDBs into one unified
                  model.
                </div>
              </div>

              <div className="feature-card reveal-child">
                <div className="feature-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2v20" />
                    <path d="M5 7h14" />
                    <path d="M7 12h10" />
                    <path d="M9 17h6" />
                  </svg>
                </div>
                <div className="feature-card__title">2) Quantify</div>
                <div className="feature-card__body">
                  Convert technical exposure into financial impact and rank by
                  urgency + business criticality.
                </div>
              </div>

              <div className="feature-card reveal-child">
                <div className="feature-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 6L9 17l-5-5" />
                    <path d="M7 17h14" opacity=".35" />
                  </svg>
                </div>
                <div className="feature-card__title">3) Execute</div>
                <div className="feature-card__body">
                  Generate a mitigation plan, assign owners, and track closure
                  with live completion visibility.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
