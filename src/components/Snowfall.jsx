import React, { useEffect, useRef } from 'react';

export default function Snowfall({ intensity = 70, showGoldDust = true, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const isMobile = width < 640;
    const flakeCount = prefersReduced ? Math.floor(intensity * 0.25) : isMobile ? Math.floor(intensity * 0.6) : intensity;
    const flakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.4 + 0.8,
      speedY: Math.random() * 0.9 + 0.35,
      drift: Math.random() * 0.6 - 0.3,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.018 + 0.006,
      alpha: Math.random() * 0.55 + 0.28,
      gold: showGoldDust && Math.random() < 0.16,
    }));

    const renderFrame = (animate = true) => {
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        if (animate) {
          f.wobble += f.wobbleSpeed;
          f.y += f.speedY;
          f.x += f.drift + Math.sin(f.wobble) * 0.35;

          if (f.y > height + 10) {
            f.y = -10;
            f.x = Math.random() * width;
          }
          if (f.x > width + 10) f.x = -10;
          if (f.x < -10) f.x = width + 10;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.gold ? f.r * 0.9 : f.r, 0, Math.PI * 2);
        if (f.gold) {
          const glowAlpha = animate ? f.alpha * (0.65 + 0.35 * Math.sin(f.wobble * 2.5)) : f.alpha * 0.6;
          ctx.fillStyle = `rgba(212, 175, 55, ${glowAlpha.toFixed(3)})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(212, 175, 55, 0.85)';
        } else {
          ctx.fillStyle = `rgba(255, 253, 247, ${f.alpha.toFixed(3)})`;
          ctx.shadowBlur = f.r > 2.2 ? 6 : 0;
          ctx.shadowColor = 'rgba(255, 253, 247, 0.6)';
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (animate) {
        animationId = window.requestAnimationFrame(() => renderFrame(true));
      }
    };

    if (prefersReduced) {
      renderFrame(false);
    } else {
      renderFrame(true);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [intensity, showGoldDust]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-10 ${className}`}
    />
  );
}
