import { useEffect, useRef } from 'react';

interface Bubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  freqX: number;
  freqY: number;
  driftX: number;
  driftY: number;
  depth: number; // 0.45..1 for subtle depth/opacity layering
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [role="tab"], [role="dialog"]';

export function BubbleGravityCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: 0, y: 0, active: false, lastMove: 0 };
    const ripples: Ripple[] = [];
    let bubbles: Bubble[] = [];
    let rafId = 0;
    let paused = document.hidden;

    const getCount = (w: number) => (w >= 1024 ? 18 : w >= 640 ? 12 : 8);

    const createBubbles = (count: number) => {
      bubbles = Array.from({ length: count }, (_, i) => {
        const depth = 0.5 + (i % 5) * 0.125;
        const r = Math.round((16 + Math.random() * 28) * (0.75 + depth * 0.35));
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r,
          phase: Math.random() * Math.PI * 2,
          freqX: 0.00025 + Math.random() * 0.0003,
          freqY: 0.00022 + Math.random() * 0.00028,
          driftX: 0.006 + Math.random() * 0.007,
          driftY: 0.006 + Math.random() * 0.007,
          depth,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const desired = getCount(width);
      if (bubbles.length !== desired) {
        createBubbles(desired);
      }
    };

    resize();

    const handleMove = (e: PointerEvent) => {
      if (!isFinePointer) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      pointer.lastMove = performance.now();
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest(INTERACTIVE_SELECTOR)) return;

      const x = e.clientX;
      const y = e.clientY;
      ripples.push({ x, y, r: 8, maxR: 150, alpha: 0.34 });

      // Gentle radial displacement for nearby bubbles
      const impulseRadius = 220;
      for (const b of bubbles) {
        const dx = b.x - x;
        const dy = b.y - y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.5 && dist < impulseRadius) {
          const strength = (1 - dist / impulseRadius) * 2.2;
          b.vx += (dx / dist) * strength;
          b.vy += (dy / dist) * strength;
        }
      }
    };

    const handleVisibility = () => {
      paused = document.hidden;
      if (!paused && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const drawBubble = (b: Bubble) => {
      const alphaScale = 0.42 + b.depth * 0.42;

      // Translucent glass sphere body
      const grad = ctx.createRadialGradient(
        b.x - b.r * 0.32,
        b.y - b.r * 0.34,
        b.r * 0.08,
        b.x,
        b.y,
        b.r
      );
      grad.addColorStop(0, `rgba(255, 255, 255, ${0.68 * alphaScale})`);
      grad.addColorStop(0.55, `rgba(222, 232, 246, ${0.2 * alphaScale})`);
      grad.addColorStop(0.88, `rgba(130, 162, 218, ${0.14 * alphaScale})`);
      grad.addColorStop(1, `rgba(82, 120, 199, ${0.2 * alphaScale})`);

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Delicate silver-blue outline
      ctx.lineWidth = 0.85;
      ctx.strokeStyle = `rgba(128, 148, 182, ${0.32 * alphaScale})`;
      ctx.stroke();

      // Soft inner specular highlight
      ctx.beginPath();
      ctx.ellipse(
        b.x - b.r * 0.3,
        b.y - b.r * 0.34,
        b.r * 0.24,
        b.r * 0.13,
        -Math.PI / 4,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = `rgba(255, 255, 255, ${0.72 * alphaScale})`;
      ctx.fill();
    };

    const tick = (now: number) => {
      if (paused) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Fade gravity influence smoothly after cursor rests
      const pointerFresh = pointer.active && now - pointer.lastMove < 1800;
      const gravityRadius = width >= 1024 ? 260 : 190;

      // Update velocities & ambient drift
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];

        // Gentle sine-wave ambient floating
        b.vx += Math.cos(now * b.freqX + b.phase) * b.driftX;
        b.vy += Math.sin(now * b.freqY + b.phase * 1.3) * b.driftY;

        // Distance-based cursor gravity attraction
        if (isFinePointer && pointerFresh) {
          const dx = pointer.x - b.x;
          const dy = pointer.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 28 && dist < gravityRadius) {
            const pull = (1 - dist / gravityRadius) * 0.055 * b.depth;
            b.vx += (dx / dist) * pull;
            b.vy += (dy / dist) * pull;
          }
        }

        // Soft bubble-to-bubble repulsion
        for (let j = i + 1; j < bubbles.length; j++) {
          const o = bubbles[j];
          const dx = o.x - b.x;
          const dy = o.y - b.y;
          const dist = Math.hypot(dx, dy);
          const minDist = b.r + o.r + 18;
          if (dist > 0.1 && dist < minDist) {
            const push = ((minDist - dist) / minDist) * 0.032;
            const nx = dx / dist;
            const ny = dy / dist;
            b.vx -= nx * push;
            b.vy -= ny * push;
            o.vx += nx * push;
            o.vy += ny * push;
          }
        }

        // Damping & max speed clamp for smooth, stable motion
        b.vx *= 0.962;
        b.vy *= 0.962;
        const speed = Math.hypot(b.vx, b.vy);
        if (speed > 2.2) {
          b.vx = (b.vx / speed) * 2.2;
          b.vy = (b.vy / speed) * 2.2;
        }

        b.x += b.vx;
        b.y += b.vy;

        // Soft boundary padding
        const pad = b.r + 6;
        if (b.x < pad) {
          b.x = pad;
          b.vx = Math.abs(b.vx) * 0.6;
        } else if (b.x > width - pad) {
          b.x = width - pad;
          b.vx = -Math.abs(b.vx) * 0.6;
        }
        if (b.y < pad) {
          b.y = pad;
          b.vy = Math.abs(b.vy) * 0.6;
        } else if (b.y > height - pad) {
          b.y = height - pad;
          b.vy = -Math.abs(b.vy) * 0.6;
        }
      }

      // Draw expanding click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += (rp.maxR - rp.r) * 0.08 + 0.8;
        rp.alpha *= 0.93;
        if (rp.alpha < 0.01 || rp.r >= rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(82, 120, 199, ${rp.alpha})`;
        ctx.stroke();
      }

      // Draw bubbles back-to-front by depth
      for (const b of bubbles) {
        drawBubble(b);
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
