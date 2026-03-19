with open("src/app/page.tsx", "r") as f:
    content = f.read()

noise_block = """    // 1. Noise/Grain Texture Generator
    const generateNoise = () => {
      const size = 128;
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const ctx = c.getContext('2d');
      if (!ctx) return;
      const img = ctx.createImageData(size, size);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = (Math.random() * 255) | 0;
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = 40; // Opacity for light theme
      }
      ctx.putImageData(img, 0, 0);
      document.documentElement.style.setProperty('--noise-url', `url(${c.toDataURL('image/png')})`);
    };
    generateNoise();"""

reveal_block = """    // 3. Scroll Reveal (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal, .reveal-scale, .reveal-left, .reveal-right, .stagger-up, .stagger-scale, .stagger-left');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealElements.forEach((el) => revealObserver.observe(el));"""

if noise_block in content:
    content = content.replace(noise_block, "")
else:
    print("Noise block not found")

if reveal_block in content:
    content = content.replace(reveal_block, "")
else:
    print("Reveal block not found")

# Insert hooks usage
hook_calls = """  useNoiseTexture();
  useScrollReveal();

  // Initialization effects"""

content = content.replace("  // Initialization effects", hook_calls)

# Insert imports
imports = """import { useNoiseTexture } from '@/hooks/useNoiseTexture';
import { useScrollReveal } from '@/hooks/useScrollReveal';
"""

content = content.replace("import React, { useState, useEffect } from 'react';", "import React, { useState, useEffect } from 'react';\n" + imports)

with open("src/app/page.tsx", "w") as f:
    f.write(content)

print("Hooks applied")
