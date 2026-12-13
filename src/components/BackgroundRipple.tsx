import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface RippleEvent {
  id: number;
  x: number;
  y: number;
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, header, nav, [role="button"], [role="tab"], [role="dialog"], .tech-frame';

const RING_DELAYS = [0, 0.14, 0.3];
const RING_SIZES = [260, 340, 420];
const RIPPLE_LIFETIME_MS = 1900;

export function BackgroundRipple() {
  const [ripples, setRipples] = useState<RippleEvent[]>([]);
  const idRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest(INTERACTIVE_SELECTOR)) return;

      const id = ++idRef.current;
      const next: RippleEvent = { id, x: e.clientX, y: e.clientY };

      setRipples((prev) => [...prev.slice(-5), next]);

      const timer = window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, RIPPLE_LIFETIME_MS);
      timersRef.current.push(timer);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      <AnimatePresence>
        {ripples.map((ripple) => (
          <div
            key={ripple.id}
            style={{ left: ripple.x, top: ripple.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            {RING_DELAYS.map((delay, i) => {
              const size = RING_SIZES[i];
              return (
                <motion.span
                  key={i}
                  initial={{ scale: 0.08, opacity: i === 0 ? 0.55 : 0.42 }}
                  animate={{ scale: 1, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 1.45,
                    delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    width: size,
                    height: size,
                    marginLeft: -size / 2,
                    marginTop: -size / 2,
                    background:
                      i === 0
                        ? 'radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(148,178,224,0.12) 48%, rgba(82,120,199,0.08) 72%, transparent 78%)'
                        : 'radial-gradient(circle, transparent 58%, rgba(148,163,184,0.08) 74%, transparent 82%)',
                    border:
                      i === 0
                        ? '1px solid rgba(82, 120, 199, 0.3)'
                        : i === 1
                          ? '1px solid rgba(140, 160, 190, 0.24)'
                          : '1px solid rgba(148, 163, 184, 0.16)',
                  }}
                  className="absolute top-0 left-0 rounded-full will-change-transform"
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
