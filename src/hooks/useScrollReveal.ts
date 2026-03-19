import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    let revealObserver: IntersectionObserver;
    
    const initObserver = () => {
      const revealElements = document.querySelectorAll('.reveal, .reveal-scale, .reveal-left, .reveal-right, .stagger-up, .stagger-scale, .stagger-left');
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            revealObserver.unobserve(e.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      
      revealElements.forEach((el) => revealObserver.observe(el));
    };

    // Small delay to ensure all child components have been fully flushed to the DOM
    const timer = setTimeout(initObserver, 100);

    return () => {
      clearTimeout(timer);
      if (revealObserver) {
        revealObserver.disconnect();
      }
    };
  }, []);
}
