import { useEffect, useRef } from 'react';

/**
 * Lightweight animated neural-constellation background for the hero section.
 * Respects prefers-reduced-motion and pauses when hidden to save battery/CPU.
 */
export function NeuralBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let isRunning = true;

    const createParticles = () => {
      const targetCount = width < 640 ? 28 : width < 1024 ? 42 : 58;
      particles = Array.from({ length: targetCount }, (_, i) => {
        const colors = [
          'rgba(56, 189, 248, 0.55)',
          'rgba(96, 165, 250, 0.5)',
          'rgba(192, 132, 252, 0.5)',
        ];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.36,
          radius: 1.3 + Math.random() * 1.9,
          color: colors[i % colors.length],
        };
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 640 ? 110 : 145;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.17;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
    };

    const loop = () => {
      if (!isRunning) return;
      drawFrame();
      animationId = window.requestAnimationFrame(loop);
    };

    resize();
    drawFrame();

    if (!prefersReduced) {
      loop();
    }

    const onVisibility = () => {
      if (document.hidden) {
        isRunning = false;
        window.cancelAnimationFrame(animationId);
      } else if (!prefersReduced) {
        isRunning = true;
        loop();
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      isRunning = false;
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}
