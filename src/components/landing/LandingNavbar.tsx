"use client";

import Link from 'next/link';
import React from 'react';

type NavItem = { name: string; href: string; id: string };

export type LandingNavbarProps = {
  items?: NavItem[];
};

const defaultItems: NavItem[] = [
  { name: "Home", href: "/", id: "home" },
  { name: "Features", href: "/features", id: "features" },
  { name: "Pricing", href: "/pricing", id: "pricing" },
];

export function LandingNavbar({
  items = defaultItems,
}: LandingNavbarProps) {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const handleResize = () => {
      if (window.innerWidth > 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  React.useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMobileMenuOpen]);

  const scrollToHref = (href: string) => {
    if (href === "#") return;
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ── Self-contained navbar styles ── */}
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --nav-primary: #FF6600;
          --nav-primary-dim: rgba(255,102,0,.12);
          --nav-text: #09090F;
          --nav-muted: rgba(9,9,15,.65);
          --nav-glass-bg: rgba(255,255,255,.7);
          --nav-glass-border: rgba(0,0,0,.08);
          --nav-bg: #FAFAFA;
        }
        /* Base reset for nav elements */
        .lnav *,
        .lnav *::before,
        .lnav *::after { box-sizing: border-box; }
        .lnav a { color: inherit; text-decoration: none; }
        .lnav button { font-family: inherit; cursor: pointer; border: none; background: none; }

        /* Nav shell */
        .lnav { position:fixed;top:0;left:0;right:0;z-index:10000;padding:24px 0;transition:padding .4s cubic-bezier(.16,1,.3,1); }
        .lnav.scrolled { padding:16px 0; }
        .lnav__container { max-width:1280px; margin:0 auto; padding:0 32px; }
        .lnav__inner {
          max-width:100%; margin:0 auto;
          display:flex; align-items:center; justify-content:space-between; gap:20px;
          background:transparent; border:1px solid transparent; border-radius:100px;
          padding:8px 12px 8px 24px;
          transition:all .4s cubic-bezier(.16,1,.3,1);
        }
        .lnav.scrolled .lnav__inner {
          background:rgba(255,255,255,.85);
          backdrop-filter:blur(24px); -webkit-backdrop-filter:blur(24px);
          border-color:rgba(0,0,0,.08);
          box-shadow:0 16px 40px rgba(0,0,0,.04);
        }
        @media (min-width:768px) {
          .lnav__inner { width:fit-content; min-width:700px; justify-content:space-between; }
        }

        /* Logo */
        .lnav__logo {
          display:flex; align-items:center; gap:10px;
          font-family:var(--font-display),var(--font-inter),sans-serif;
          font-weight:800; font-size:19px; letter-spacing:-.03em;
          color:var(--nav-text); z-index:101;
        }
        .lnav__glow-dot {
          width:10px; height:10px;
          background:var(--nav-primary); border-radius:50%;
          box-shadow:0 0 0 3px rgba(255,102,0,.2), 0 0 12px rgba(255,102,0,.6);
          animation:lnav-pulse-dot 2s ease-in-out infinite;
          flex-shrink:0;
        }
        @keyframes lnav-pulse-dot {
          0%,100% { box-shadow:0 0 0 3px rgba(255,102,0,.2),0 0 12px rgba(255,102,0,.6); }
          50%      { box-shadow:0 0 0 6px rgba(255,102,0,.1),0 0 24px rgba(255,102,0,.8); }
        }

        /* Links */
        .lnav__links { display:flex; align-items:center; gap:4px; }
        .lnav__link {
          font-size:13px; font-weight:600; color:var(--nav-muted);
          transition:all .2s; position:relative;
          padding:8px 16px; border-radius:100px; letter-spacing:.01em;
        }
        .lnav__link:hover { color:var(--nav-text); background:var(--nav-primary-dim); }

        /* CTA area */
        .lnav__cta { display:flex; align-items:center; gap:12px; flex-shrink:0; }

        /* Buttons */
        .lnav__btn {
          display:inline-flex; align-items:center; gap:8px;
          border-radius:100px; font-size:13px; height:40px; padding:0 20px;
          font-weight:500; letter-spacing:.01em; transition:all .2s;
          cursor:pointer; white-space:nowrap; font-family:inherit;
        }
        .lnav__btn-ghost {
          color:var(--nav-text);
          border:1px solid var(--nav-glass-border);
          background:var(--nav-glass-bg);
        }
        .lnav__btn-ghost:hover { border-color:rgba(255,102,0,.4); background:var(--nav-primary-dim); }
        .lnav__btn-primary {
          background:linear-gradient(135deg,#FF6600,#E65C00);
          color:#fff; border:none;
          box-shadow:0 4px 16px rgba(255,102,0,.25);
        }
        .lnav__btn-primary:hover { box-shadow:0 6px 24px rgba(255,102,0,.4); transform:translateY(-1px); }

        /* Hamburger */
        .lnav__toggle { display:none; flex-direction:column; gap:5px; padding:8px; z-index:102; }
        .lnav__toggle span { display:block; width:20px; height:2px; background:var(--nav-text); border-radius:2px; transition:all .3s; }
        @media (max-width:768px) { .lnav__toggle { display:flex; } .lnav__links, .lnav__cta-desktop { display:none !important; } }

        /* Mobile drawer */
        .lnav__mobile {
          position:fixed; inset:0; z-index:9999;
          pointer-events:none; opacity:0; transition:opacity .3s ease;
        }
        .lnav__mobile.open { pointer-events:all; opacity:1; }
        .lnav__mobile-backdrop {
          position:absolute; inset:0;
          background:rgba(9,9,15,.4);
          backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px);
        }
        .lnav__mobile-drawer {
          position:absolute; top:0; right:0; bottom:0; width:80%; max-width:320px;
          background:var(--nav-bg); border-left:1px solid var(--nav-glass-border);
          padding:100px 24px 24px; display:flex; flex-direction:column; gap:24px;
          transform:translateX(100%); transition:transform .4s cubic-bezier(.16,1,.3,1);
        }
        .lnav__mobile.open .lnav__mobile-drawer { transform:translateX(0); }
        .lnav__mobile-links { display:flex; flex-direction:column; gap:12px; }
        .lnav__mobile-link {
          font-size:18px; font-weight:600; color:var(--nav-text);
          padding:12px 0; border-bottom:1px solid var(--nav-glass-border);
          text-decoration:none; display:block; font-family:var(--font-sans),sans-serif;
        }
        .lnav__mobile-link:last-child { border-bottom:none; }
        .lnav__mobile-actions { margin-top:auto; display:flex; flex-direction:column; gap:12px; }
        .lnav__btn-block { width:100%; justify-content:center; border-radius:12px !important; padding:12px 20px !important; height:auto !important; }
      `}} />

      {/* ── Nav ── */}
      <nav className={`lnav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="lnav__container">
          <div className="lnav__inner">
            <Link
              href="/"
              className="lnav__logo"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = '/';
              }}
            >
              <div className="lnav__glow-dot" />
              <span>Fortress</span>
            </Link>

            <div className="lnav__links hidden md:flex items-center gap-1">
              {items.map((item) => (
                item.href.startsWith("#") ? (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToHref(item.href);
                    }}
                    className="lnav__link"
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link key={item.id} href={item.href} className="lnav__link">
                    {item.name}
                  </Link>
                )
              ))}
            </div>

            <div className="lnav__cta">
              <div className="lnav__cta-desktop" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <a href="/login" className="lnav__btn lnav__btn-ghost">Sign In</a>
                <button className="lnav__btn lnav__btn-primary">Book Demo</button>
              </div>

              <button
                className="lnav__toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                <span style={{ transform: isMobileMenuOpen ? 'translateY(7px) rotate(45deg)' : 'none' }} />
                <span style={{ opacity: isMobileMenuOpen ? 0 : 1 }} />
                <span style={{ transform: isMobileMenuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Mobile drawer ── */}
      <div className={`lnav__mobile ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="lnav__mobile-backdrop" onClick={() => setIsMobileMenuOpen(false)} />
        <div className="lnav__mobile-drawer">
          <div className="lnav__mobile-links">
            {items.map((item) => (
              item.href.startsWith("#") ? (
                <a
                  key={item.id}
                  href={item.href}
                  className="lnav__mobile-link"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    scrollToHref(item.href);
                  }}
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.id}
                  href={item.href}
                  className="lnav__mobile-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )
            ))}
          </div>
          <div className="lnav__mobile-actions">
            <a href="/login" className="lnav__btn lnav__btn-ghost lnav__btn-block">Sign In</a>
            <button className="lnav__btn lnav__btn-primary lnav__btn-block">Book Demo</button>
          </div>
        </div>
      </div>
    </>
  );
}


