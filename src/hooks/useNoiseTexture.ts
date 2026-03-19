import { useEffect } from 'react';

export function useNoiseTexture() {
  useEffect(() => {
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
  }, []);
}
