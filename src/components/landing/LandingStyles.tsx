import React from "react";

export function LandingStyles() {
  return (
    <style dangerouslySetInnerHTML={{ __html: `
        /* ─────────────────────────────────────────
        DESIGN TOKENS (LIGHT THEME + BLAZE ORANGE)
        ───────────────────────────────────────── */
        :root {
        --bg: #FAFAFA;
        --bg-2: #F3F4F6;
        --primary: #FF6600;
        --primary-dim: rgba(255,102,0,.12);
        --primary-glow: rgba(255,102,0,.35);
        --accent: #FF8533;
        --peak: #CC5200; /* Darker orange for text gradients on light bg */
        --text: #09090F;
        --muted: rgba(9,9,15,.65);
        --dim: rgba(9,9,15,.4);
        --glass-bg: rgba(255,255,255,.7);
        --glass-bg-2: rgba(255,255,255,.9);
        --glass-border: rgba(0,0,0,.08);
        --glass-border-hi: rgba(255,102,0,.35);
        --r: 16px;
        --r-lg: 24px;
        --r-xl: 32px;
        }
        /* ─────────────────────────────────────────
        RESET + BASE
        ───────────────────────────────────────── */
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased}
        body{background:var(--bg);color:var(--text);font-family:var(--font-sans),sans-serif;overflow-x:hidden}
        img,svg{display:block;max-width:100%}
        a{color:inherit;text-decoration:none}
        button{font-family:inherit;cursor:pointer;border:none;background:none}
        ul{list-style:none}
        /* ─────────────────────────────────────────
        FULL-PAGE GRAIN TEXTURE
        ───────────────────────────────────────── */
        body::after{
        content:'';
        position:fixed;inset:0;
        z-index:9997;
        pointer-events:none;
        background-image:var(--noise-url);
        background-size:128px 128px;
        opacity:0.04;
        mix-blend-mode:multiply;
        }
        .noise-filter{display:none}
        /* ─────────────────────────────────────────
        UTILITY CLASSES
        ───────────────────────────────────────── */
        .text-gradient{background:linear-gradient(135deg,var(--peak) 0%,var(--primary) 45%,var(--accent) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .text-gradient-h{background:linear-gradient(90deg,var(--peak) 0%,var(--primary) 60%,var(--accent) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .glass{background:var(--glass-bg);backdrop-filter:blur(24px) saturate(160%);-webkit-backdrop-filter:blur(24px) saturate(160%);border:1px solid var(--glass-border)}
        .g-border{position:relative;isolation:isolate}
        .g-border::before{content:'';position:absolute;inset:-1px;border-radius:inherit;background:linear-gradient(135deg,rgba(255,102,0,.4) 0%,transparent 40%,rgba(255,153,77,.25) 100%);z-index:-1;opacity:0;transition:opacity .3s}
        .g-border:hover::before{opacity:1}
        .g-border-always::before{opacity:1}
        .mask-bottom{-webkit-mask-image:linear-gradient(to bottom,black 60%,transparent 100%);mask-image:linear-gradient(to bottom,black 60%,transparent 100%)}
        .mask-top{-webkit-mask-image:linear-gradient(to top,black 60%,transparent 100%);mask-image:linear-gradient(to top,black 60%,transparent 100%)}
        .mask-sides{-webkit-mask-image:linear-gradient(to right,transparent 0%,black 15%,black 85%,transparent 100%);mask-image:linear-gradient(to right,transparent 0%,black 15%,black 85%,transparent 100%)}
        .container{max-width:1280px;margin:0 auto;padding:0 32px}
        .container-sm{max-width:960px;margin:0 auto;padding:0 32px}
        .noise-glass{position:relative}
        .noise-glass::after{content:'';position:absolute;inset:0;border-radius:inherit;background-image:var(--noise-url);background-size:128px 128px;pointer-events:none;z-index:1;opacity:.4;mix-blend-mode:screen}
        @property --angle{syntax:'<angle>';initial-value:0deg;inherits:false}
        .spin-border{position:relative}
        .spin-border::before{content:'';position:absolute;inset:-2px;border-radius:inherit;background:conic-gradient(from var(--angle),transparent 0%,rgba(255,102,0,.8) 15%,rgba(255,153,77,.4) 30%,transparent 45%,transparent 100%);animation:spin-angle 4s linear infinite;z-index:-1}
        @keyframes spin-angle{to{--angle:360deg}}
        .glow-dot{width:8px;height:8px;background:var(--primary);border-radius:50%;box-shadow:0 0 0 3px rgba(255,102,0,.2),0 0 12px rgba(255,102,0,.6);animation:pulse-dot 2s ease-in-out infinite}
        @keyframes pulse-dot{0%,100%{box-shadow:0 0 0 3px rgba(255,102,0,.2),0 0 12px rgba(255,102,0,.6)}50%{box-shadow:0 0 0 6px rgba(255,102,0,.1),0 0 24px rgba(255,102,0,.8)}}
        /* ─────────────────────────────────────────
        SCROLL REVEAL
        ───────────────────────────────────────── */
        .reveal{opacity:0;transform:translateY(36px);transition:opacity .8s cubic-bezier(.16,1,.3,1),transform .8s cubic-bezier(.16,1,.3,1)}
        .reveal.visible{opacity:1;transform:none}
        .reveal-scale{opacity:0;transform:scale(.92);transition:opacity .7s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1)}
        .reveal-scale.visible{opacity:1;transform:none}
        .reveal-left{opacity:0;transform:translateX(-48px);transition:opacity .8s cubic-bezier(.16,1,.3,1),transform .8s cubic-bezier(.16,1,.3,1)}
        .reveal-left.visible{opacity:1;transform:none}
        .reveal-right{opacity:0;transform:translateX(48px);transition:opacity .8s cubic-bezier(.16,1,.3,1),transform .8s cubic-bezier(.16,1,.3,1)}
        .reveal-right.visible{opacity:1;transform:none}
        .stagger-up>*{opacity:0;transform:translateY(32px);transition:opacity .6s cubic-bezier(.16,1,.3,1),transform .6s cubic-bezier(.16,1,.3,1)}
        .stagger-up.visible>*{opacity:1;transform:none}
        .stagger-up.visible>*:nth-child(1){transition-delay:.05s}
        .stagger-up.visible>*:nth-child(2){transition-delay:.1s}
        .stagger-up.visible>*:nth-child(3){transition-delay:.15s}
        .stagger-up.visible>*:nth-child(4){transition-delay:.2s}
        .stagger-up.visible>*:nth-child(5){transition-delay:.25s}
        .stagger-up.visible>*:nth-child(6){transition-delay:.3s}
        .stagger-up.visible>*:nth-child(7){transition-delay:.35s}
        .stagger-scale>*{opacity:0;transform:scale(.85) translateY(24px);transition:opacity .6s cubic-bezier(.16,1,.3,1),transform .6s cubic-bezier(.16,1,.3,1)}
        .stagger-scale.visible>*{opacity:1;transform:none}
        .stagger-scale.visible>*:nth-child(1){transition-delay:.06s}
        .stagger-scale.visible>*:nth-child(2){transition-delay:.12s}
        .stagger-scale.visible>*:nth-child(3){transition-delay:.18s}
        .stagger-scale.visible>*:nth-child(4){transition-delay:.24s}
        .stagger-scale.visible>*:nth-child(5){transition-delay:.3s}
        .stagger-scale.visible>*:nth-child(6){transition-delay:.36s}
        .stagger-scale.visible>*:nth-child(7){transition-delay:.42s}
        .stagger-left>*{opacity:0;transform:translateX(-32px);transition:opacity .6s cubic-bezier(.16,1,.3,1),transform .6s cubic-bezier(.16,1,.3,1)}
        .stagger-left.visible>*{opacity:1;transform:none}
        .stagger-left.visible>*:nth-child(1){transition-delay:.08s}
        .stagger-left.visible>*:nth-child(2){transition-delay:.16s}
        .stagger-left.visible>*:nth-child(3){transition-delay:.2s}
        .stagger-left.visible>*:nth-child(4){transition-delay:.24s}
        [data-delay="1"]{transition-delay:.1s}
        [data-delay="2"]{transition-delay:.18s}
        [data-delay="3"]{transition-delay:.26s}
        [data-delay="4"]{transition-delay:.34s}
        [data-delay="5"]{transition-delay:.42s}
        [data-delay="6"]{transition-delay:.5s}
        /* ─────────────────────────────────────────
        NAVBAR - UPGRADED
        ───────────────────────────────────────── */
        .nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:24px 0;transition:padding .4s cubic-bezier(.16,1,.3,1)}
        .nav.scrolled{padding:16px 0}
        .nav__inner{max-width:100%;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:20px;background:transparent;border:1px solid transparent;border-radius:100px;padding:8px 12px 8px 24px;transition:all .4s cubic-bezier(.16,1,.3,1)}
        .nav.scrolled .nav__inner{background:rgba(255,255,255,.8);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border-color:rgba(0,0,0,.08);box-shadow:0 16px 40px rgba(0,0,0,.04)}
        @media (min-width: 768px) {
          .nav__inner { width: fit-content; min-width: 700px; justify-content: space-between; }
        }
        .nav__logo{display:flex;align-items:center;gap:10px;font-family:var(--font-display);font-weight:800;font-size:19px;letter-spacing:-.03em;color:var(--text); z-index: 101}
        .nav__links{display:flex;align-items:center;gap:4px}
        .nav__link{font-size:13px;font-weight:600;color:var(--muted);transition:all .2s;position:relative;padding:8px 16px;border-radius:100px;letter-spacing:0.01em}
        .nav__link:hover{color:var(--text);background:var(--primary-dim)}
        .nav__link.active-nav {color: var(--primary) !important; background: transparent; }
        .nav__cta{display:flex;align-items:center;gap:12px;flex-shrink:0}
        .btn{display:inline-flex;align-items:center;gap:8px;padding:10px 22px;border-radius:10px;font-size:14px;font-weight:500;letter-spacing:.01em;transition:all .2s;cursor:pointer;white-space:nowrap}
        .nav__cta .btn{border-radius:100px;font-size:13px;height:40px;padding:0 20px;}
        .btn-ghost{color:var(--text);border:1px solid var(--glass-border);background:var(--glass-bg)}
        .btn-ghost:hover{border-color:rgba(255,102,0,.4);background:var(--primary-dim)}
        .btn-primary{background:linear-gradient(135deg,var(--primary),#E65C00);color:#fff;box-shadow:0 4px 16px rgba(255,102,0,.25)}
        .btn-primary:hover{box-shadow:0 6px 24px rgba(255,102,0,.4);transform:translateY(-1px)}
        .btn-lg{padding:14px 32px;font-size:16px;border-radius:12px}
        .btn-icon{width:18px;height:18px;flex-shrink:0}
        
        /* ─────────────────────────────────────────
        MOBILE MENU DRAWER
        ───────────────────────────────────────── */
        .mobile-menu {
          position: fixed; inset: 0; z-index: 99;
          pointer-events: none; opacity: 0; transition: opacity 0.3s ease;
        }
        .mobile-menu.open { pointer-events: all; opacity: 1; }
        .mobile-menu__backdrop {
          position: absolute; inset: 0; background: rgba(9, 9, 15, 0.4);
          backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
        }
        .mobile-menu__drawer {
          position: absolute; top: 0; right: 0; bottom: 0; width: 80%; max-width: 320px;
          background: var(--bg); border-left: 1px solid var(--glass-border);
          padding: 100px 24px 24px; display: flex; flex-direction: column; gap: 24px;
          transform: translateX(100%); transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .mobile-menu.open .mobile-menu__drawer { transform: translateX(0); }
        .mobile-menu__links { display: flex; flex-direction: column; gap: 12px; }
        .mobile-menu__link {
          font-size: 18px; font-weight: 600; color: var(--text); padding: 12px 0;
          border-bottom: 1px solid var(--glass-border); text-decoration: none;
        }

        /* ─────────────────────────────────────────
        HERO
        ───────────────────────────────────────── */
        .hero{position:relative;height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;padding:72px 32px 24px}
        .hero__bg{position:absolute;inset:0;z-index:0}
        .hero__overlay{position:absolute;inset:0;z-index:1;background:
        radial-gradient(ellipse 80% 50% at 30% 40%,rgba(255,102,0,.08) 0%,transparent 60%),
        radial-gradient(ellipse 60% 40% at 70% 60%,rgba(204,82,0,.05) 0%,transparent 50%),
        radial-gradient(ellipse 50% 35% at 50% 30%,rgba(255,153,77,.06) 0%,transparent 55%),
        linear-gradient(to bottom,rgba(250,250,250,.85) 0%,rgba(250,250,250,.75) 35%,rgba(250,250,250,.95) 65%,rgba(250,250,250,1) 100%),
        radial-gradient(ellipse 100% 80% at 50% 50%,transparent 0%,rgba(250,250,250,.6) 70%,rgba(250,250,250,1) 100%)}
        .hero__content{position:relative;z-index:2;text-align:center;max-width:960px;margin:0 auto}
        .hero__badge{display:inline-flex;align-items:center;gap:8px;padding:5px 12px 5px 8px;border-radius:100px;background:var(--primary-dim);border:1px solid rgba(255,102,0,.2);font-size:12px;font-weight:600;color:#CC5200;margin-bottom:20px;animation:badge-glow 3s ease-in-out infinite;letter-spacing:-.01em}
        @keyframes badge-glow{0%,100%{box-shadow:0 0 16px rgba(255,102,0,.1)}50%{box-shadow:0 0 28px rgba(255,102,0,.25)}}
        .hero__badge-new{background:linear-gradient(90deg,var(--primary),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;font-weight:800;font-size:11px;text-transform:uppercase;letter-spacing:.08em}
        .hero__title{font-family:var(--font-display);font-weight:400;font-size:clamp(40px,5.5vw,72px);line-height:1.06;letter-spacing:-.04em;margin-bottom:18px;color:var(--text)}
        .hero__title em{font-style:normal;font-weight:500;color:var(--primary);text-shadow:0 0 40px rgba(255,102,0,.2)}
        .hero__sub{font-size:clamp(15px,1.6vw,17px);color:var(--muted);line-height:1.6;max-width:480px;margin:0 auto 28px;font-weight:400;letter-spacing:-.01em}
        .hero__actions{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;margin-bottom:28px}
        .btn-hero-primary{
        position:relative;
        padding:15px 32px;min-width:200px;height:52px;justify-content:center;
        font-size:15px;font-weight:500;
        background:rgba(255,255,255,.9);
        backdrop-filter:blur(24px) saturate(180%);
        -webkit-backdrop-filter:blur(24px) saturate(180%);
        border-radius:100px;color:var(--primary);
        border:1px solid rgba(255,102,0,.3);
        box-shadow:0 4px 24px rgba(255,102,0,.15),0 0 60px rgba(255,102,0,.08);
        letter-spacing:-.01em;
        transition:all .35s cubic-bezier(.16,1,.3,1);
        overflow:hidden;isolation:isolate;
        display:inline-flex;align-items:center;gap:10px;
        animation:hero-btn-breathe 4s ease-in-out infinite;
        }
        @keyframes hero-btn-breathe{
        0%,100%{box-shadow:0 4px 24px rgba(255,102,0,.15),0 0 60px rgba(255,102,0,.08)}
        50%{box-shadow:0 8px 32px rgba(255,102,0,.25),0 0 80px rgba(255,102,0,.12)}
        }
        .btn-hero-primary::before{
        content:'';position:absolute;inset:-1px;border-radius:inherit;
        background:conic-gradient(from var(--angle),transparent 0%,rgba(255,153,77,.8) 18%,rgba(255,102,0,.6) 35%,transparent 52%,transparent 100%);
        animation:spin-angle 3.5s linear infinite;
        z-index:-1;
        }
        .btn-hero-primary::after{
        content:'';position:absolute;
        top:0;left:-80%;width:50%;height:100%;
        background:linear-gradient(105deg,transparent 0%,rgba(255,102,0,.1) 50%,transparent 100%);
        transform:skewX(-15deg);
        animation:btn-shimmer 4.5s ease-in-out infinite 0.8s;
        pointer-events:none;
        }
        @keyframes btn-shimmer{
        0%,100%{left:-80%;opacity:0}
        8%{opacity:1}
        45%{left:140%;opacity:0}
        }
        .btn-hero-primary:hover{
        background:#fff;
        border-color:rgba(255,102,0,.6);
        box-shadow:0 6px 32px rgba(255,102,0,.3),0 0 80px rgba(255,102,0,.15);
        transform:translateY(-2px);
        animation:none;
        }
        .btn-hero-primary:active{transform:translateY(0)}
        .btn-hero-ghost{
        position:relative;
        padding:15px 32px;min-width:200px;height:52px;justify-content:center;
        font-size:15px;font-weight:500;
        color:var(--text);
        letter-spacing:-.01em;
        transition:all .25s cubic-bezier(.16,1,.3,1);
        display:inline-flex;align-items:center;gap:10px;
        border:1px solid rgba(0,0,0,.08);
        background:rgba(0,0,0,.02);
        backdrop-filter:blur(12px);
        border-radius:100px;
        overflow:hidden;
        }
        .btn-hero-ghost:hover{color:#000;border-color:rgba(0,0,0,.15);background:rgba(0,0,0,.05)}
        .btn-hero-ghost svg{transition:transform .3s cubic-bezier(.16,1,.3,1);flex-shrink:0}
        .btn-hero-ghost:hover svg{transform:translateX(3px)}
        .hero__stats{position:relative;z-index:4;display:flex;gap:1px;margin-top:20px;border-radius:var(--r-lg);overflow:hidden;border:1px solid var(--glass-border)}
        .hero__stat{flex:1;padding:10px 18px;background:rgba(255,255,255,.6);backdrop-filter:blur(32px);text-align:center;position:relative}
        .hero__stat::before{content:'';position:absolute;left:0;top:20%;bottom:20%;width:1px;background:var(--glass-border)}
        .hero__stat:first-child::before{display:none}
        .hero__stat-value{font-family:var(--font-display);font-size:20px;font-weight:800;letter-spacing:-.03em;background:linear-gradient(135deg,var(--peak),var(--primary));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .hero__stat-label{font-size:11px;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-top:4px;font-family:var(--font-mono);white-space:nowrap;font-weight:600}
        .hero::after{content:'';position:absolute;bottom:0;left:0;right:0;height:380px;background:linear-gradient(to top,var(--bg) 0%,rgba(250,250,250,.9) 40%,transparent 100%);z-index:3;pointer-events:none}
        /* ─────────────────────────────────────────
        LOGO STRIP
        ───────────────────────────────────────── */
        .logos{padding:32px 0;border-top:1px solid var(--glass-border);border-bottom:1px solid var(--glass-border);overflow:hidden;position:relative}
        .logos::before,.logos::after{content:'';position:absolute;top:0;bottom:0;width:160px;z-index:2;pointer-events:none}
        .logos::before{left:0;background:linear-gradient(to right,var(--bg),transparent)}
        .logos::after{right:0;background:linear-gradient(to left,var(--bg),transparent)}
        .logos__label{text-align:center;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--dim);margin-bottom:18px;font-family:var(--font-mono);font-weight:600}
        .logos__track{display:flex;gap:64px;align-items:center;animation:ticker 28s linear infinite;width:max-content}
        .logos__track:hover{animation-play-state:paused}
        .logos__item{font-family:var(--font-display);font-weight:700;font-size:16px;color:rgba(0,0,0,.3);letter-spacing:.02em;white-space:nowrap;transition:color .3s}
        .logos__item:hover{color:rgba(0,0,0,.7)}
        @keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        /* ─────────────────────────────────────────
        SECTION HEADERS
        ───────────────────────────────────────── */
        .section-tag{display:inline-flex;align-items:center;gap:8px;padding:4px 14px;border-radius:100px;border:1px solid rgba(255,102,0,.2);background:var(--primary-dim);font-size:12px;font-weight:700;color:var(--primary);text-transform:uppercase;letter-spacing:.08em;font-family:var(--font-mono);margin-bottom:20px}
        .section-tag-dot{width:6px;height:6px;border-radius:50%;background:var(--primary);flex-shrink:0}
        .section-title{font-family:var(--font-display);font-weight:400;font-size:clamp(22px,2.2vw,32px);line-height:1.12;letter-spacing:-.03em;margin-bottom:10px;color:var(--text)}
        .section-sub{font-size:15px;color:var(--muted);line-height:1.6;max-width:500px;letter-spacing:-.01em}
        /* ─────────────────────────────────────────
        FEATURES
        ───────────────────────────────────────── */
        .features{padding:80px 0;position:relative}
        .features::before{content:'';position:absolute;inset:0;background-image:var(--noise-url);background-size:200px 200px;pointer-events:none;z-index:0;opacity:.04;mix-blend-mode:multiply}
        .features::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 50% at 50% 50%,rgba(255,102,0,.03) 0%,transparent 70%);pointer-events:none;z-index:0}
        .features__header{text-align:center;margin-bottom:40px}
        .features__header .section-sub{margin:0 auto}
        .features__grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px}
        .feature-card{border-radius:var(--r-xl);background:linear-gradient(145deg,rgba(255,102,0,.04) 0%,rgba(255,255,255,.9) 40%,rgba(255,153,77,.02) 100%);border:1px solid var(--glass-border);padding:28px;position:relative;overflow:hidden;transition:transform .3s cubic-bezier(.16,1,.3,1),border-color .3s,box-shadow .3s;isolation:isolate;backdrop-filter:blur(12px)}
        .feature-card:hover{transform:translateY(-4px);border-color:rgba(255,102,0,.35);box-shadow:0 24px 80px rgba(0,0,0,.08),0 0 48px rgba(255,102,0,.08)}
        .feature-card::after{content:'';position:absolute;top:0;left:20%;right:20%;height:1px;background:linear-gradient(90deg,transparent,rgba(255,102,0,.5),rgba(255,153,77,.3),transparent);opacity:0;transition:opacity .3s}
        .feature-card:hover::after{opacity:1}
        .feature-card--wide{grid-column:span 2}
        .feature-card--tall{grid-row:span 2;display:flex;flex-direction:column}
        .feature-card--tall .feature-card__visual{flex:1}
        .feature-card--full{grid-column:1 / -1;display:grid !important;grid-template-columns:1fr 1.5fr;gap:32px;align-items:center}
        .feature-card__icon{width:48px;height:48px;border-radius:12px;background:var(--primary-dim);border:1px solid rgba(255,102,0,.15);display:grid;place-items:center;margin-bottom:20px;position:relative;z-index:1}
        .feature-card__icon svg{width:22px;height:22px;color:var(--primary)}
        .feature-card__title{font-family:var(--font-display);font-size:20px;font-weight:600;letter-spacing:-.02em;margin-bottom:10px;position:relative;z-index:1;color:var(--text)}
        .feature-card__body{font-size:15px;color:var(--muted);line-height:1.7;position:relative;z-index:1}
        .feature-card__visual{margin-top:24px;border-radius:12px;overflow:hidden;position:relative;z-index:1}
        .feature-card--wide .feature-card__body{max-width:480px}
        .terminal{background:#FFFFFF;border:1px solid rgba(0,0,0,.06);box-shadow:inset 0 2px 10px rgba(0,0,0,.02);border-radius:12px;padding:20px;font-family:var(--font-mono);font-size:13px;overflow:hidden}
        .terminal__bar{display:flex;gap:6px;margin-bottom:16px}
        .terminal__dot{width:10px;height:10px;border-radius:50%}
        .terminal__dot--red{background:#FF5F57}
        .terminal__dot--yellow{background:#FEBC2E}
        .terminal__dot--green{background:#28C840}
        .terminal__line{display:flex;align-items:flex-start;gap:8px;margin-bottom:6px;opacity:0;animation:type-in .4s forwards}
        .terminal__prompt{color:var(--primary);font-weight:700}
        .terminal__cmd{color:#0F172A}
        .terminal__out{color:#16A34A;padding-left:16px;font-size:12px}
        .terminal__line:nth-child(2){animation-delay:.4s}
        .terminal__line:nth-child(3){animation-delay:.8s}
        .terminal__line:nth-child(4){animation-delay:1.2s}
        .terminal__line:nth-child(5){animation-delay:1.6s}
        .terminal__line:nth-child(6){animation-delay:2s}
        @keyframes type-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
        .waveform{display:flex;align-items:center;gap:3px;height:48px;padding:8px 0}
        .waveform__bar{flex:1;background:linear-gradient(to top,rgba(255,102,0,.3),rgba(255,153,77,.7));border-radius:4px;animation:wave 1.4s ease-in-out infinite;transform-origin:bottom}
        @keyframes wave{0%,100%{transform:scaleY(1)}50%{transform:scaleY(0.3)}}
        .waveform__bar:nth-child(even){animation-delay:.2s}
        .waveform__bar:nth-child(3n){animation-delay:.4s}
        .waveform__bar:nth-child(5n){animation-delay:.6s}
        .grid-visual{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;height:120px}
        .grid-visual__cell{border-radius:6px;background:rgba(255,102,0,.04);border:1px solid rgba(255,102,0,.1);transition:background .3s}
        .grid-visual__cell.active{background:rgba(255,102,0,.2);border-color:rgba(255,102,0,.4);box-shadow:0 0 16px rgba(255,102,0,.15)}
        /* ─────────────────────────────────────────
        PLATFORM SECTION
        ───────────────────────────────────────── */
        .platform{padding:80px 0;position:relative;background:linear-gradient(180deg,rgba(250,250,250,0) 0%,rgba(0,0,0,.02) 30%,rgba(0,0,0,.02) 70%,rgba(250,250,250,0) 100%)}
        .platform__grid{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
        .platform__steps{margin-top:40px;display:flex;flex-direction:column;gap:0}
        .platform__step{display:flex;gap:18px;padding:22px 0;border-bottom:1px solid var(--glass-border);position:relative;cursor:default;transition:all .25s}
        .platform__step:last-child{border-bottom:none}
        .platform__step:hover .platform__step-num{background:var(--primary);color:#fff;border-color:var(--primary)}
        .platform__step:hover .platform__step-title{color:var(--primary)}
        .platform__step-num{width:32px;height:32px;border-radius:8px;border:1px solid rgba(0,0,0,.1);background:#fff;display:grid;place-items:center;font-family:var(--font-mono);font-size:12px;font-weight:700;color:var(--muted);flex-shrink:0;margin-top:2px;transition:all .25s}
        .platform__step-title{font-family:var(--font-display);font-size:17px;font-weight:600;letter-spacing:-.02em;margin-bottom:6px;color:var(--text)}
        .platform__step-body{font-size:14px;color:var(--muted);line-height:1.7}
        .dashboard{border-radius:var(--r-xl);overflow:hidden;border:1px solid rgba(0,0,0,.08);background:rgba(255,255,255,.9);backdrop-filter:blur(40px);position:relative;transform:perspective(1200px) rotateY(-4deg) rotateX(2deg);transition:transform .5s cubic-bezier(.16,1,.3,1);box-shadow:32px 32px 80px rgba(0,0,0,.08),-1px -1px 0 rgba(255,255,255,.5)}
        .dashboard::after{content:'';position:absolute;inset:0;border-radius:inherit;background-image:var(--noise-url);background-size:96px 96px;pointer-events:none;opacity:.04;mix-blend-mode:multiply;z-index:1}
        .dashboard:hover{transform:perspective(1200px) rotateY(0deg) rotateX(0deg)}
        .dashboard::before{content:'';position:absolute;inset:-1px;border-radius:inherit;background:linear-gradient(135deg,rgba(255,102,0,.3) 0%,transparent 40%,rgba(255,153,77,.2) 100%);z-index:-1}
        .dash__topbar{padding:14px 20px;border-bottom:1px solid rgba(0,0,0,.05);display:flex;align-items:center;gap:12px;background:rgba(0,0,0,.02)}
        .dash__dot{width:8px;height:8px;border-radius:50%}
        .dash__metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:rgba(0,0,0,.05)}
        .dash__metric{background:#fff;padding:16px 20px}
        .dash__metric-val{font-family:var(--font-display);font-size:18px;font-weight:800;letter-spacing:-.03em;color:var(--text)}
        .dash__metric-label{font-size:11px;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;margin-top:2px;font-weight:600}
        .dash__chart{padding:20px;background:#fff}
        .dash__chart-bars{display:flex;align-items:flex-end;gap:4px;height:80px}
        .dash__bar{flex:1;border-radius:4px 4px 0 0;animation:bar-grow .8s cubic-bezier(.16,1,.3,1) forwards;transform-origin:bottom}
        @keyframes bar-grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
        .dash__bar:nth-child(odd){background:linear-gradient(to top,rgba(255,102,0,.5),rgba(255,102,0,.15))}
        .dash__bar:nth-child(even){background:linear-gradient(to top,rgba(255,153,77,.4),rgba(255,153,77,.1))}
        .dash__alerts{padding:0 20px 20px;display:flex;flex-direction:column;gap:8px;background:#fff}
        .dash__alert{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:8px;background:rgba(0,0,0,.02);border:1px solid rgba(0,0,0,.04);font-size:13px}
        .dash__alert-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
        .dash__alert-text{color:var(--text)}
        .dash__alert-time{margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--dim);font-weight:600}
        /* ─────────────────────────────────────────
        METRICS / NUMBERS
        ───────────────────────────────────────── */
        .metrics{padding:80px 0;position:relative;overflow:hidden}
        .metrics::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 50%,rgba(255,102,0,.03) 0%,transparent 70%)}
        .metrics__grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:rgba(0,0,0,.06);border:1px solid rgba(0,0,0,.06);border-radius:var(--r-xl);overflow:hidden}
        .metric{padding:28px 28px;background:linear-gradient(150deg,rgba(255,102,0,.02) 0%,rgba(255,255,255,.9) 50%,rgba(255,153,77,.02) 100%);backdrop-filter:blur(24px);position:relative;overflow:hidden}
        .metric::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,rgba(255,102,0,.5),transparent);transform:scaleX(0);transform-origin:left;transition:transform .5s cubic-bezier(.16,1,.3,1)}
        .metric:hover::after{transform:scaleX(1)}
        .metric__value{font-family:var(--font-display);font-size:36px;font-weight:500;letter-spacing:-.04em;line-height:1;background:linear-gradient(135deg,var(--peak),var(--primary));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .metric__suffix{font-size:32px;opacity:.8}
        .metric__label{font-size:14px;color:var(--text);margin-top:8px;letter-spacing:.01em;font-weight:500}
        .metric__sub{font-size:12px;color:var(--muted);margin-top:4px;font-family:var(--font-mono)}
        /* ─────────────────────────────────────────
        PRICING
        ───────────────────────────────────────── */
        .pricing{padding:80px 0;position:relative;background:linear-gradient(180deg,rgba(250,250,250,0) 0%,rgba(0,0,0,.02) 30%,rgba(0,0,0,.02) 70%,rgba(250,250,250,0) 100%)}
        .pricing::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 60% 50% at 50% 30%,rgba(255,102,0,.04) 0%,transparent 70%);pointer-events:none;z-index:0}
        .pricing__header{text-align:center;margin-bottom:36px}
        .pricing__header .section-sub{margin:0 auto}
        .pricing__toggle{display:flex;align-items:center;gap:12px;margin-top:16px;justify-content:center;font-size:14px;color:var(--text);font-weight:500}
        .pricing__toggle-switch{width:44px;height:24px;border-radius:100px;background:rgba(0,0,0,.06);border:1px solid rgba(0,0,0,.08);position:relative;cursor:pointer;transition:background .2s}
        .pricing__toggle-switch.active{background:var(--primary-dim);border-color:rgba(255,102,0,.4)}
        .pricing__toggle-thumb{width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.1);position:absolute;top:2px;left:2px;transition:all .2s}
        .pricing__toggle-switch.active .pricing__toggle-thumb{left:22px;background:var(--primary)}
        .pricing__save{display:inline-flex;padding:2px 8px;border-radius:100px;background:rgba(255,102,0,.15);color:var(--primary);font-size:11px;font-weight:700;letter-spacing:.04em}
        .pricing__cards{display:grid;grid-template-columns:1fr 1.1fr 1fr;gap:20px;align-items:start}
        .pricing-card{border-radius:var(--r-xl);padding:32px;position:relative;overflow:hidden;transition:transform .3s}
        .pricing-card:hover{transform:translateY(-4px)}
        .pricing-card--free{background:linear-gradient(160deg,rgba(255,102,0,.02) 0%,rgba(255,255,255,.9) 50%,rgba(255,153,77,.02) 100%);border:1px solid rgba(0,0,0,.08);backdrop-filter:blur(12px)}
        .pricing-card--pro{background:linear-gradient(160deg,rgba(255,102,0,.06) 0%,rgba(255,255,255,1) 40%,rgba(255,153,77,.04) 100%);margin:-20px 0;border:1px solid rgba(255,102,0,.3);backdrop-filter:blur(16px);box-shadow:0 24px 48px rgba(0,0,0,.05)}
        .pricing-card--ent{background:linear-gradient(160deg,rgba(255,102,0,.02) 0%,rgba(255,255,255,.9) 50%,rgba(255,102,0,.02) 100%);border:1px solid rgba(0,0,0,.08);backdrop-filter:blur(12px)}
        .pricing-card::before{content:'';position:absolute;inset:0;border-radius:inherit;background-image:var(--noise-url);background-size:128px 128px;pointer-events:none;opacity:.04;mix-blend-mode:multiply}
        .pricing-card__badge{display:inline-flex;padding:4px 12px;border-radius:100px;background:linear-gradient(135deg,var(--primary),var(--accent));font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#fff;margin-bottom:20px}
        .pricing-card__name{font-family:var(--font-display);font-size:18px;font-weight:600;letter-spacing:-.02em;margin-bottom:6px;color:var(--text)}
        .pricing-card__desc{font-size:14px;color:var(--muted);line-height:1.6;margin-bottom:28px;min-height:44px}
        .pricing-card__price{display:flex;align-items:baseline;gap:6px;margin-bottom:28px}
        .pricing-card__amount{font-family:var(--font-display);font-size:40px;font-weight:400;letter-spacing:-.04em;line-height:1;color:var(--text)}
        .pricing-card--pro .pricing-card__amount{background:linear-gradient(135deg,var(--peak),var(--primary));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;font-weight:600}
        .pricing-card__period{font-size:14px;color:var(--muted);font-weight:500}
        .pricing-card__divider{height:1px;background:rgba(0,0,0,.06);margin:0 0 24px}
        .pricing-card__features{display:flex;flex-direction:column;gap:12px;margin-bottom:32px}
        .pricing-card__feature{display:flex;align-items:flex-start;gap:10px;font-size:14px;color:var(--text)}
        .pricing-card__check{width:18px;height:18px;flex-shrink:0;margin-top:1px}
        .pricing-card__check--ok{color:var(--primary)}
        .pricing-card__check--no{color:rgba(0,0,0,.2)}
        .btn-plan{width:100%;padding:14px;border-radius:12px;font-size:15px;font-weight:500;text-align:center;transition:all .25s;cursor:pointer}
        .btn-plan-ghost{background:rgba(0,0,0,.03);border:1px solid rgba(0,0,0,.08);color:var(--text)}
        .btn-plan-ghost:hover{border-color:rgba(255,102,0,.4);background:var(--primary-dim);color:var(--primary)}
        .btn-plan-primary{background:linear-gradient(135deg,var(--primary),#E65C00);color:#fff;box-shadow:0 4px 16px rgba(255,102,0,.25)}
        .btn-plan-primary:hover{box-shadow:0 6px 24px rgba(255,102,0,.4);transform:translateY(-1px)}
        /* ─────────────────────────────────────────
        TESTIMONIALS
        ───────────────────────────────────────── */
        .testimonials{padding:80px 0;overflow:hidden;position:relative}
        .testimonials__header{text-align:center;margin-bottom:32px}
        .testimonials__track{display:flex;gap:20px;animation:slide-t 35s linear infinite;width:max-content}
        .testimonials__track:hover{animation-play-state:paused}
        @keyframes slide-t{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        .testimonial-card{width:340px;flex-shrink:0;border-radius:var(--r-lg);background:linear-gradient(145deg,rgba(255,102,0,.03) 0%,rgba(255,255,255,.9) 50%,rgba(255,153,77,.02) 100%);border:1px solid var(--glass-border);padding:28px;position:relative;overflow:hidden;transition:border-color .3s;backdrop-filter:blur(12px);display:flex;flex-direction:column;box-shadow:0 12px 32px rgba(0,0,0,.03)}
        .testimonial-card:hover{border-color:rgba(255,102,0,.3)}
        .testimonial-card__quote{font-size:24px;line-height:1;color:rgba(255,102,0,.3);font-family:var(--font-display);font-weight:800;margin-bottom:8px;position:relative;z-index:1}
        .testimonial-card__text{font-size:15px;color:var(--text);line-height:1.7;margin-bottom:24px;position:relative;z-index:1;flex:1}
        .testimonial-card__author{display:flex;align-items:center;gap:12px;position:relative;z-index:1;margin-top:auto}
        .testimonial-card__avatar{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,102,0,.2);flex-shrink:0;object-fit:cover}
        .testimonial-card__name{font-size:14px;font-weight:600;color:var(--text)}
        .testimonial-card__role{font-size:12px;color:var(--muted)}
        /* ─────────────────────────────────────────
        FINAL CTA
        ───────────────────────────────────────── */
        .cta-section{padding:80px 0;position:relative;overflow:hidden;background:linear-gradient(180deg,rgba(250,250,250,0) 0%,rgba(255,245,235,.5) 40%,rgba(255,245,235,.5) 60%,rgba(250,250,250,0) 100%)}
        .cta-section::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 60% 80% at 50% 60%,rgba(255,102,0,.06) 0%,transparent 70%)}
        .cta-panel{border-radius:var(--r-xl);background:linear-gradient(145deg,rgba(255,102,0,.06) 0%,rgba(255,255,255,.9) 40%,rgba(255,153,77,.04) 100%);border:1px solid rgba(255,102,0,.2);backdrop-filter:blur(40px);padding:56px 56px;text-align:center;position:relative;overflow:hidden;box-shadow:0 24px 64px rgba(255,102,0,.08)}
        .cta-panel::before{content:'';position:absolute;inset:0;border-radius:inherit;background-image:var(--noise-url);background-size:96px 96px;pointer-events:none;opacity:.03;mix-blend-mode:multiply}
        .cta-panel::after{content:'';position:absolute;top:0;left:20%;right:20%;height:1px;background:linear-gradient(90deg,transparent,rgba(255,102,0,.6),rgba(255,153,77,.4),transparent)}
        .cta-panel__title{font-family:var(--font-display);font-size:clamp(22px,2.8vw,36px);font-weight:500;letter-spacing:-.03em;line-height:1.12;margin-bottom:12px;position:relative;z-index:1;color:var(--text)}
        .cta-panel__sub{font-size:15px;color:var(--muted);line-height:1.6;max-width:420px;margin:0 auto 28px;position:relative;z-index:1}
        .cta-panel__actions{display:flex;align-items:center;justify-content:center;gap:16px;position:relative;z-index:1}
        .cta-panel__note{font-size:13px;color:var(--dim);margin-top:16px;position:relative;z-index:1;font-family:var(--font-mono);font-weight:600}
        /* ─────────────────────────────────────────
        FOOTER
        ───────────────────────────────────────── */
        .footer{padding:48px 0 28px;border-top:1px solid rgba(0,0,0,.08);position:relative;background:#fff;z-index:5;isolation:isolate}
        .footer::before{content:'';position:absolute;top:0;left:10%;right:10%;height:1px;background:linear-gradient(90deg,transparent,rgba(255,102,0,.3),rgba(255,153,77,.2),transparent)}
        .footer__grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:48px;margin-bottom:40px}
        .footer__brand{display:flex;flex-direction:column;gap:16px}
        .footer__logo{display:flex;align-items:center;gap:10px;font-family:var(--font-display);font-weight:800;font-size:18px;color:var(--text)}
        .footer__tagline{font-size:14px;color:var(--muted);line-height:1.6;max-width:260px}
        .footer__socials{display:flex;gap:12px;margin-top:4px}
        .footer__social{width:36px;height:36px;border-radius:8px;background:rgba(0,0,0,.03);border:1px solid rgba(0,0,0,.08);display:grid;place-items:center;transition:all .2s;color:var(--muted)}
        .footer__social:hover{border-color:rgba(255,102,0,.4);color:var(--primary);background:var(--primary-dim)}
        .footer__col-title{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--text);margin-bottom:16px;font-family:var(--font-mono)}
        .footer__links{display:flex;flex-direction:column;gap:10px}
        .footer__link{font-size:14px;color:var(--muted);transition:color .2s;font-weight:500}
        .footer__link:hover{color:var(--primary)}
        .footer__bottom{padding-top:32px;border-top:1px solid rgba(0,0,0,.08);display:flex;align-items:center;justify-content:space-between;gap:16px}
        .footer__copy{font-size:13px;color:var(--dim);font-family:var(--font-mono);font-weight:600}
        .footer__status{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--muted);font-weight:500}
        /* ─────────────────────────────────────────
        REFRACTION / SPECIAL FX
        ───────────────────────────────────────── */
        .refract{position:relative;overflow:hidden}
        .refract::after{content:'';position:absolute;top:-100%;left:-100%;width:60%;height:200%;background:linear-gradient(105deg,transparent 20%,rgba(255,255,255,.6) 50%,transparent 80%);transform:skewX(-25deg);transition:left .6s ease,top .6s ease;pointer-events:none}
        .refract:hover::after{left:150%;top:150%}
        .orb{position:absolute;border-radius:50%;filter:blur(80px);pointer-events:none;animation:orb-float 8s ease-in-out infinite}
        .orb--1{width:600px;height:400px;background:rgba(255,102,0,.05);top:-200px;right:-200px;animation-delay:0s}
        .orb--2{width:400px;height:600px;background:rgba(255,153,77,.04);bottom:-200px;left:-100px;animation-delay:-4s}
        @keyframes orb-float{0%,100%{transform:translate(0,0)}50%{transform:translate(30px,-30px)}}
        .section-sep{height:1px;background:linear-gradient(90deg,transparent 5%,rgba(255,102,0,.2) 30%,rgba(255,153,77,.15) 50%,rgba(255,102,0,.2) 70%,transparent 95%);margin:0 auto;max-width:960px;position:relative;overflow:visible}
        .section-sep::before{content:'';position:absolute;left:15%;right:15%;top:-60px;bottom:-60px;background:radial-gradient(ellipse 100% 100% at 50% 50%,rgba(255,102,0,.04) 0%,transparent 70%);pointer-events:none}
        .section-sep::after{content:'';display:block;width:80px;height:1px;background:linear-gradient(90deg,transparent,rgba(255,102,0,.6),transparent);position:absolute;top:0;animation:line-travel 3s ease-in-out infinite}
        @keyframes line-travel{0%{left:10%;transform:translateX(-50%);opacity:0}20%{opacity:1}80%{opacity:1}100%{left:90%;transform:translateX(-50%);opacity:0}}
        /* ─────────────────────────────────────────
        CARD MOUSE GLOW
        ───────────────────────────────────────── */
        .feature-card__glow,.pricing-card__glow,.testimonial-card__glow{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .4s;z-index:0}
        .feature-card:hover .feature-card__glow,.pricing-card:hover .pricing-card__glow,.testimonial-card:hover .testimonial-card__glow{opacity:1}
        /* ─────────────────────────────────────────
        FEATURE CARD STATUS BADGES
        ───────────────────────────────────────── */
        .feature-status{position:absolute;top:20px;right:20px;display:flex;align-items:center;gap:6px;padding:4px 10px;border-radius:100px;background:rgba(40,200,100,.15);border:1px solid rgba(40,200,100,.3);font-size:11px;font-family:var(--font-mono);color:rgba(22,163,74,1);z-index:2;font-weight:700}
        .feature-status__dot{width:5px;height:5px;border-radius:50%;background:rgba(22,163,74,1);animation:pulse-dot 2s ease-in-out infinite}
        .feature-status--warn{background:rgba(254,188,46,.15);border-color:rgba(254,188,46,.3);color:rgba(217,119,6,1)}
        .feature-status--warn .feature-status__dot{background:rgba(217,119,6,1)}
        .feature-status--info{background:rgba(255,102,0,.12);border-color:rgba(255,102,0,.25);color:var(--primary)}
        .feature-status--info .feature-status__dot{background:var(--primary)}
        /* ─────────────────────────────────────────
        TRACE DIAGRAM
        ───────────────────────────────────────── */
        .trace-diagram{display:flex;flex-direction:column;gap:6px}
        .trace-row{display:flex;align-items:center;gap:8px;height:28px}
        .trace-label{font-size:11px;font-family:var(--font-mono);color:var(--text);width:80px;flex-shrink:0;text-align:right;font-weight:600}
        .trace-bar-wrap{flex:1;height:12px;background:rgba(0,0,0,.05);border-radius:6px;position:relative;overflow:hidden}
        .trace-bar{height:100%;border-radius:6px;position:absolute;top:0;transform:scaleX(0);transform-origin:left;animation:trace-grow .8s cubic-bezier(.16,1,.3,1) forwards}
        .trace-bar--api{background:linear-gradient(90deg,rgba(255,102,0,.6),rgba(255,102,0,.4));left:0;width:95%}
        .trace-bar--auth{background:linear-gradient(90deg,rgba(255,153,77,.6),rgba(255,153,77,.4));left:0;width:75%}
        .trace-bar--db{background:linear-gradient(90deg,rgba(40,200,100,.6),rgba(40,200,100,.4));left:0;width:55%}
        .trace-bar--cache{background:linear-gradient(90deg,rgba(254,188,46,.6),rgba(254,188,46,.4));left:0;width:40%}
        .trace-bar--render{background:linear-gradient(90deg,rgba(255,214,153,.7),rgba(255,214,153,.4));left:0;width:30%}
        .trace-row:nth-child(1) .trace-bar{animation-delay:.1s}
        .trace-row:nth-child(2) .trace-bar{animation-delay:.3s}
        .trace-row:nth-child(3) .trace-bar{animation-delay:.5s}
        .trace-row:nth-child(4) .trace-bar{animation-delay:.6s}
        .trace-row:nth-child(5) .trace-bar{animation-delay:.7s}
        @keyframes trace-grow{to{transform:scaleX(1)}}
        .trace-time{font-size:10px;font-family:var(--font-mono);color:var(--muted);width:40px;flex-shrink:0;font-weight:600}
        /* ─────────────────────────────────────────
        FORECAST CHART (SVG)
        ───────────────────────────────────────── */
        .forecast-chart{position:relative;width:100%;height:100px;overflow:hidden}
        .forecast-chart svg{width:100%;height:100%}
        .forecast-line{stroke:var(--primary);stroke-width:2;fill:none;stroke-dasharray:400;stroke-dashoffset:400;animation:draw-line 2s cubic-bezier(.16,1,.3,1) forwards}
        .forecast-area{fill:url(#forecastGrad);opacity:0;animation:fade-in .8s .6s forwards}
        .forecast-pred{stroke:var(--primary);stroke-width:1.5;fill:none;stroke-dasharray:6 4;opacity:0;animation:fade-in .5s 1.2s forwards}
        .forecast-zone{fill:rgba(255,102,0,.08);opacity:0;animation:fade-in .5s 1.4s forwards}
        .forecast-alert{fill:rgba(254,188,46,.9);opacity:0;animation:pulse-appear 1s 1.6s forwards}
        @keyframes draw-line{to{stroke-dashoffset:0}}
        @keyframes fade-in{to{opacity:1}}
        @keyframes pulse-appear{0%{opacity:0;r:0}50%{opacity:1;r:6}100%{opacity:1;r:4}}
        /* ─────────────────────────────────────────
        PLATFORM STEP ENHANCEMENTS
        ───────────────────────────────────────── */
        .platform__steps{position:relative}
        .platform__steps::before{content:'';position:absolute;left:15px;top:0;bottom:0;width:2px;background:linear-gradient(to bottom,transparent,rgba(255,102,0,.15) 10%,rgba(255,102,0,.15) 90%,transparent);z-index:0}
        .platform__step{position:relative;z-index:1}
        .platform__step::before{content:'';position:absolute;left:15px;top:0;width:2px;height:0;background:linear-gradient(to bottom,var(--primary),var(--accent));transition:height .5s cubic-bezier(.16,1,.3,1);z-index:0}
        .platform__step:hover::before{height:100%}
        .platform__step-badge{display:inline-flex;padding:2px 8px;border-radius:100px;font-size:10px;font-family:var(--font-mono);color:var(--muted);border:1px solid rgba(0,0,0,.1);margin-top:6px;opacity:0;transform:translateY(4px);transition:all .3s .1s;font-weight:600;background:#fff}
        .platform__step:hover .platform__step-badge{opacity:1;transform:none;border-color:rgba(255,102,0,.3);color:var(--primary)}
        /* ─────────────────────────────────────────
        METRIC SPARKLINES
        ───────────────────────────────────────── */
        .metric__sparkline{margin-top:12px;height:32px;display:flex;align-items:flex-end;gap:2px}
        .metric__spark-bar{flex:1;border-radius:2px;background:rgba(255,102,0,.25);transform:scaleY(0);transform-origin:bottom;animation:spark-grow .6s cubic-bezier(.16,1,.3,1) forwards}
        @keyframes spark-grow{to{transform:scaleY(1)}}
        .metric__trend{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-family:var(--font-mono);margin-top:6px;font-weight:600}
        .metric__trend--up{color:rgba(22,163,74,1)}
        .metric__trend--up svg{color:rgba(22,163,74,1)}
        .metric__trend--down{color:rgba(220,38,38,1)}
        /* ─────────────────────────────────────────
        PRICING ENHANCEMENTS
        ───────────────────────────────────────── */
        .pricing-card__topbar{height:2px;background:linear-gradient(90deg,transparent,rgba(255,102,0,.4),transparent);margin:-24px -24px 20px;border-radius:var(--r-xl) var(--r-xl) 0 0}
        .pricing-card--pro .pricing-card__topbar{background:linear-gradient(90deg,transparent,rgba(255,153,77,.8),rgba(255,102,0,.6),transparent);height:3px}
        /* ─────────────────────────────────────────
        TESTIMONIAL STARS
        ───────────────────────────────────────── */
        .testimonial-stars{display:flex;gap:2px;margin-bottom:12px;position:relative;z-index:1}
        .testimonial-star{color:rgba(254,188,46,.9);font-size:14px}
        /* ─────────────────────────────────────────
        FLOATING PARTICLES
        ───────────────────────────────────────── */
        .particles{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}
        .particle{position:absolute;border-radius:50%;background:rgba(255,102,0,.4);animation:float-particle linear infinite}
        @keyframes float-particle{0%{transform:translateY(0) translateX(0);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translateY(-100vh) translateX(40px);opacity:0}}
        /* ─────────────────────────────────────────
        SECTION DECORATIVE DOTS
        ───────────────────────────────────────── */
        .deco-grid{position:absolute;opacity:.06;pointer-events:none;z-index:0}
        .deco-grid--dots{background-image:radial-gradient(rgba(255,102,0,.5) 1px,transparent 1px);background-size:24px 24px}
        /* ─────────────────────────────────────────
        CTA FLOATING RINGS
        ───────────────────────────────────────── */
        .cta-ring{position:absolute;border-radius:50%;border:1px solid rgba(255,102,0,.1);pointer-events:none;animation:ring-pulse 4s ease-in-out infinite}
        .cta-ring--1{width:300px;height:300px;top:-100px;right:-100px;animation-delay:0s}
        .cta-ring--2{width:200px;height:200px;bottom:-60px;left:-60px;animation-delay:-2s}
        .cta-ring--3{width:150px;height:150px;top:50%;left:50%;transform:translate(-50%,-50%);animation-delay:-1s}
        @keyframes ring-pulse{0%,100%{opacity:.4;transform:scale(1)}50%{opacity:.1;transform:scale(1.15)}}
        .cta-ring--3{animation-name:ring-pulse-center}
        @keyframes ring-pulse-center{0%,100%{opacity:.3;transform:translate(-50%,-50%) scale(1)}50%{opacity:.08;transform:translate(-50%,-50%) scale(1.2)}}
        /* ─────────────────────────────────────────
        MOBILE NAV HAMBURGER
        ───────────────────────────────────────── */
        .nav__toggle{display:none;flex-direction:column;gap:5px;padding:8px;background:none;border:none;cursor:pointer;z-index:102}
        .nav__toggle span{display:block;width:20px;height:2px;background:var(--text);border-radius:2px;transition:all .3s}
        /* ─────────────────────────────────────────
        INTEGRATION BADGES (Replaces Manual Vanilla JS)
        ───────────────────────────────────────── */
        .integration-badge{padding:4px 12px;border-radius:100px;border:1px solid rgba(0,0,0,.08);background:rgba(0,0,0,.04);font-size:13px;color:rgba(0,0,0,.65);transition:all .2s;cursor:default}
        .integration-badge:hover{border-color:rgba(255,102,0,.4);color:#000;background:rgba(255,102,0,.1)}
        /* ─────────────────────────────────────────
        RESPONSIVE
        ───────────────────────────────────────── */
        @media(max-width:1024px){
        .nav__links{gap:2px}
        .nav__link{font-size:12px;padding:8px 10px}
        .nav__cta .btn{padding:8px 16px;font-size:13px}
        .features__grid{grid-template-columns:1fr 1fr}
        .feature-card--wide{grid-column:span 2}
        .feature-card--tall{grid-row:span 1;grid-column:span 2}
        .feature-card--full{grid-column:1 / -1}
        .platform__grid{grid-template-columns:1fr;gap:56px}
        .dashboard{transform:none}
        .pricing__cards{grid-template-columns:1fr;gap:16px;max-width:480px;margin:0 auto}
        .pricing-card--pro{margin:0}
        .metrics__grid{grid-template-columns:1fr 1fr}
        .footer__grid{grid-template-columns:1fr 1fr;gap:40px}
        }
        @media(max-width:768px){
        .features__grid{grid-template-rows:auto}
        .nav__toggle{display:flex}
        .hero{height:auto;min-height:100vh;min-height:100svh;padding:100px 24px 48px}
        .hero__title{font-size:clamp(32px,7vw,48px)}
        .hero__stats{flex-direction:column;border-radius:var(--r-lg)}
        .hero__stat::before{display:none}
        .hero__stat{padding:12px 16px;text-align:left;display:flex;align-items:center;gap:12px}
        .hero__stat-value{font-size:18px}
        .features{padding:48px 0}
        .features__grid{grid-template-columns:1fr}
        .feature-card--wide,.feature-card--full,.feature-card--tall{grid-column:span 1}
        .feature-card--tall{grid-row:span 1}
        .feature-card--full{grid-template-columns:1fr !important}
        .platform{padding:48px 0}
        .metrics__grid{grid-template-columns:1fr 1fr}
        .pricing{padding:48px 0}
        .pricing__cards{max-width:100%}
        .cta-panel{padding:40px 24px}
        .cta-panel__actions{flex-direction:column;width:100%}
        .cta-panel__actions .btn{width:100%;justify-content:center}
        .footer__grid{grid-template-columns:1fr 1fr}
        .footer__brand{grid-column:1 / -1}
        .footer__bottom{flex-direction:column;gap:12px;text-align:center}
        .container,.container-sm{padding:0 20px}
        .testimonial-card{width:280px}
        .section-title{font-size:clamp(20px,5vw,28px)}
        }
        @media(max-width:480px){
        .hero{padding:88px 16px 40px}
        .metrics__grid{grid-template-columns:1fr}
        .hero__actions{flex-direction:column;width:100%}
        .btn-hero-primary,.btn-hero-ghost{width:100%;justify-content:center}
        .footer__grid{grid-template-columns:1fr}
        .container,.container-sm{padding:0 16px}
        .testimonial-card{width:260px}
        .feature-card{padding:22px}
        .pricing-card{padding:24px}
        .cta-panel{padding:32px 16px}
        .logos__track{gap:40px}
        }

    ` }} />
  );
}
