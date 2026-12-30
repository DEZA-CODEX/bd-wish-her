import React, { useEffect, useRef } from 'react';

interface TrailDot {
  id: number;
  x: number;
  y: number;
  life: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

// Delicate rose-and-champagne stardust trail following cursor/touch on a single lightweight canvas.
export const RomanticCursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const dots: TrailDot[] = [];
    let counter = 0;
    let lastEmit = 0;
    const palette = ['#f6ced9', '#e4c38e', '#eb8aa6', '#fff2f5'];

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastEmit < 36) return;
      lastEmit = now;
      if (dots.length > 36) dots.shift();
      dots.push({
        id: counter++,
        x: e.clientX,
        y: e.clientY,
        life: 1,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -(0.35 + Math.random() * 0.55),
        size: 1.8 + Math.random() * 2.4,
        color: palette[counter % palette.length],
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        d.life -= 0.024;
        if (d.life <= 0) {
          dots.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = d.life * 0.65;
        ctx.fillStyle = d.color;
        ctx.shadowColor = d.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size * d.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
};
