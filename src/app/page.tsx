"use client";

import React, { useState, useEffect } from 'react';
import { useNoiseTexture } from '@/hooks/useNoiseTexture';
import { useScrollReveal } from '@/hooks/useScrollReveal';

import { TestimonialsSection as RealTestimonialsSection } from '@/components/TestimonialsSection';
import { FooterSection as RealFooterSection } from '@/components/FooterSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';

import { CtaSection } from '@/components/landing/CtaSection';
import { LandingHero } from '@/components/landing/LandingHero';
import { LogoStrip } from '@/components/landing/LogoStrip';
import { PricingSection } from '@/components/landing/PricingSection';
import { FaqSection } from '@/components/landing/FaqSection';
import { LandingStyles } from '@/components/landing/LandingStyles';

// Fallback components removed


export default function Page() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [featureParticles, setFeatureParticles] = useState<React.CSSProperties[]>([]);
  const [ctaParticles, setCtaParticles] = useState<React.CSSProperties[]>([]);

  useNoiseTexture();
  useScrollReveal();

  // Initialization effects
  useEffect(() => {
    let counterObserver: IntersectionObserver;

    const initDOMEffects = () => {
      // 4. Counter Animation
      const animateCounter = (el: HTMLElement, target: number, duration: number) => {
        const start = 0;
        let startTime: number | null = null;
        const isFloat = String(target).includes('.');
        const step = (ts: number) => {
          if (!startTime) startTime = ts;
          const progress = Math.min((ts - startTime) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          const val = start + (target - start) * ease;
          el.textContent = isFloat ? val.toFixed(2) : Math.floor(val).toString();
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };

      const counterElements = document.querySelectorAll('.counter, [data-count]');
      counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            const target = parseFloat(el.getAttribute('data-target') || el.getAttribute('data-count') || '0');
            animateCounter(el, target, 1800);
            counterObserver.unobserve(el);
          }
        });
      }, { threshold: 0.5 });
      counterElements.forEach((el) => counterObserver.observe(el));

      // 5. 3D Card Tilt & Mouse Glow
      const cards = document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card') as NodeListOf<HTMLElement>;
      cards.forEach((card: HTMLElement) => {
        if (card.querySelector('.feature-card__glow, .pricing-card__glow, .testimonial-card__glow')) return;

        // Glow Element
        const glow = document.createElement('div');
        if (card.classList.contains('feature-card')) glow.className = 'feature-card__glow';
        if (card.classList.contains('pricing-card')) glow.className = 'pricing-card__glow';
        if (card.classList.contains('testimonial-card')) glow.className = 'testimonial-card__glow';
        card.insertBefore(glow, card.firstChild);

        const handleMouseMove = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const cx = x / rect.width - 0.5;
          const cy = y / rect.height - 0.5;
          card.style.transform = `perspective(800px) rotateX(${-cy * 6}deg) rotateY(${cx * 6}deg) translateZ(4px)`;
          glow.style.background = `radial-gradient(500px circle at ${x}px ${y}px, rgba(255,102,0,.08), transparent 40%)`;
        };
        const handleMouseLeave = () => {
          card.style.transform = '';
          glow.style.background = '';
        };
        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);
      });

      // 6. Magnetic Buttons
      const buttons = document.querySelectorAll('.btn-primary, .btn-hero-primary, .btn-plan-primary') as NodeListOf<HTMLElement>;
      buttons.forEach((btn: HTMLElement) => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
          const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
          btn.style.transform = `translate(${x}px, ${y}px)`;
        };
        const handleMouseLeave = () => {
          btn.style.transform = '';
        };
        btn.addEventListener('mousemove', handleMouseMove);
        btn.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    const timer = setTimeout(initDOMEffects, 100);

    // 7. Floating Particles (Generated on mount to avoid hydration mismatch)
    const generateParticles = (count: number) => {
      return Array.from({ length: count }).map(() => ({
        left: `${Math.random() * 100}%`,
        top: `${60 + Math.random() * 40}%`,
        width: `${1 + Math.random() * 2}px`,
        height: `${1 + Math.random() * 2}px`,
        animationDuration: `${6 + Math.random() * 10}s`,
        animationDelay: `${Math.random() * 8}s`,
        background: Math.random() > 0.6 ? 'rgba(255,102,0,.3)' : undefined,
      }));
    };
    // eslint-disable-next-line
    setFeatureParticles(generateParticles(20));
    // eslint-disable-next-line
    setCtaParticles(generateParticles(15));

    // 8. Load Unicorn Studio Script
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.1.0/dist/unicornStudio.umd.js";
    script.async = true;
    script.onload = () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if ((window as any).UnicornStudio) (window as any).UnicornStudio.init();
    };
    document.body.appendChild(script);

    return () => {
      clearTimeout(timer);
      if (counterObserver) counterObserver.disconnect();
    };
  }, []);

  // Data Definitions
  const dashBarsHeights = [45, 62, 78, 55, 82, 70, 90, 65, 75, 50, 88, 60, 72, 45, 85, 68, 92, 55, 78, 65, 80, 70, 88, 60];

  return (
    <>
      <LandingStyles />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200;12..96,300;12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Inter:wght@200;300;400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />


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

      {/* NAV */}


      <LandingHero />

      <LogoStrip />

      {/* FEATURES */}
      <FeaturesSection featureParticles={featureParticles} dashBarsHeights={dashBarsHeights} />


      <RealTestimonialsSection />

      <div className="section-sep"></div>

      {/* PRICING */}
      <PricingSection isAnnual={isAnnual} setIsAnnual={setIsAnnual} />

      <div className="section-sep"></div>

      {/* FAQ */}
      <FaqSection />

      <div className="section-sep"></div>

      {/* CTA */}
      <CtaSection ctaParticles={ctaParticles} />

      <RealFooterSection />
    </>
  );
}