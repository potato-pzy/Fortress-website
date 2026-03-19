"use client"

import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"

export default function PricingPlans() {
    const plans = [
        {
            name: "Starter",
            desc: "For small security teams establishing baseline visibility.",
            price: "$999",
            period: "/mo",
            features: [
                "Unified Risk Dashboard",
                "Up to 5 Integrations",
                "Basic Financial Risk",
                "Community Support"
            ],
            btnText: "Start Free Trial",
            highlight: false
        },
        {
            name: "Business",
            desc: "For growing organizations scaling compliance and remediation.",
            price: "$2,499",
            period: "/mo",
            features: [
                "Automated GRC Mapping",
                "Up to 20 Integrations",
                "Kanban Remediation Board",
                "Advanced Risk Quantification",
                "Priority 24/7 Support"
            ],
            btnText: "Get Started",
            highlight: true
        },
        {
            name: "Enterprise",
            desc: "For large enterprises requiring custom architecture and scale.",
            price: "Custom",
            period: "",
            features: [
                "Unlimited Integrations",
                "Custom Framework Mapping",
                "Dedicated TAM",
                "On-Premises Deployment Option",
                "Custom SLAs"
            ],
            btnText: "Contact Sales",
            highlight: false
        }
    ];

    function Badge({ children }: { children: React.ReactNode }) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                style={{
                    display: "inline-flex", alignItems: "center",
                    padding: "5px 14px", borderRadius: 100,
                    background: "rgba(255,87,34,0.06)",
                    border: "1px solid rgba(255,87,34,0.18)",
                    color: "#FF5722", fontSize: 11, fontWeight: 700,
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    fontFamily: "'JetBrains Mono', monospace",
                    marginBottom: 20, position: "relative", overflow: "hidden",
                }}
            >
                <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
                <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
                    style={{
                        position: "absolute", inset: 0, zIndex: 0,
                        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
                        transform: "skewX(-12deg)",
                    }}
                />
            </motion.div>
        )
    }

    return (
        <section id="pricing" style={{ padding: "100px 0 120px", background: "#fbfbfd", borderTop: "1px solid rgba(210,210,215,0.4)" }}>
            <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 32px" }}>

                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: 72 }}>
                    <Badge>Pricing</Badge>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 90, damping: 22, delay: 0.1 }}
                        style={{
                            fontFamily: "'Figtree',sans-serif",
                            fontSize: "clamp(36px, 4vw, 56px)",
                            fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.03em",
                            color: "#1d1d1f", marginBottom: 16,
                        }}
                    >
                        Predictable pricing for<br />unpredictable threats.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{ fontSize: 18, color: "#86868b", maxWidth: 520, margin: "0 auto", lineHeight: 1.65, fontFamily: "'Figtree', sans-serif" }}
                    >
                        Scale your security posture seamlessly. No hidden fees, no complex usage limits.
                    </motion.p>
                </div>

                {/* Pricing Cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24, alignItems: "center" }}>
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            style={{
                                background: "#ffffff",
                                borderRadius: 32,
                                padding: 40,
                                border: plan.highlight ? "2px solid #FF5722" : "1px solid rgba(210,210,215,0.5)",
                                boxShadow: plan.highlight ? "0 24px 64px rgba(255,87,34,0.08)" : "0 4px 24px rgba(0,0,0,0.02)",
                                position: "relative",
                                display: "flex", flexDirection: "column", height: plan.highlight ? "105%" : "100%"
                            }}
                        >
                            {plan.highlight && (
                                <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: "#FF5722", color: "#fff", padding: "6px 16px", borderRadius: 100, fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace" }}>
                                    Most Popular
                                </div>
                            )}

                            <h3 style={{ fontFamily: "'Figtree', sans-serif", fontSize: 22, fontWeight: 800, color: "#1d1d1f", marginBottom: 8, letterSpacing: "-0.02em" }}>
                                {plan.name}
                            </h3>
                            <p style={{ color: "#86868b", fontSize: 15, lineHeight: 1.6, marginBottom: 24, minHeight: 48, fontFamily: "'Figtree', sans-serif" }}>
                                {plan.desc}
                            </p>

                            <div style={{ marginBottom: 32, display: "flex", alignItems: "baseline", gap: 4 }}>
                                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 42, fontWeight: 800, color: "#1d1d1f", letterSpacing: "-0.04em", lineHeight: 1 }}>
                                    {plan.price}
                                </span>
                                <span style={{ color: "#86868b", fontSize: 15, fontWeight: 600, fontFamily: "'Figtree', sans-serif" }}>
                                    {plan.period}
                                </span>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                style={{
                                    width: "100%", padding: "14px 0", borderRadius: 12,
                                    background: plan.highlight ? "#FF5722" : "rgba(245,245,247,1)",
                                    color: plan.highlight ? "#ffffff" : "#1d1d1f",
                                    fontFamily: "'Figtree', sans-serif", fontSize: 15, fontWeight: 700,
                                    border: plan.highlight ? "none" : "1px solid rgba(210,210,215,0.6)",
                                    cursor: "pointer", marginBottom: 40,
                                    boxShadow: plan.highlight ? "0 4px 20px rgba(255,87,34,0.25)" : "none",
                                    transition: "background 0.2s"
                                }}
                            >
                                {plan.btnText}
                            </motion.button>

                            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
                                <div style={{ fontSize: 12, fontWeight: 800, color: "#1d1d1f", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "'JetBrains Mono', monospace", marginBottom: 4 }}>
                                    What's Included
                                </div>
                                {plan.features.map((feature, j) => (
                                    <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                                        <CheckCircle size={18} style={{ color: "#FF5722", flexShrink: 0, marginTop: 2 }} />
                                        <span style={{ fontFamily: "'Figtree', sans-serif", fontSize: 15, color: "#1d1d1f", fontWeight: 500, lineHeight: 1.5 }}>
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
