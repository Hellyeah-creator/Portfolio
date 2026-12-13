import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface RippleEvent {
  id: number;
  x: number;
  y: number;
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, header, nav, [role="button"], [role="tab"], [role="dialog"], .tech-frame, .orbital-node';

const RINGS = [
  { size: 320, delay: 0, duration: 1.35, width: 1.8, color: 'rgba(72, 118, 206, 0.52)', initialOpacity: 0.9 },
  { size: 420, delay: 0.14, duration: 1.55, width: 1.4, color: 'rgba(110, 146, 208, 0.42)', initialOpacity: 0.78 },
  { size: 520, delay: 0.28, duration: 1.75, width: 1.1, color: 'rgba(140, 158, 184, 0.34)', initialOpacity: 0.65 },
];

const RIPPLE_LIFETIME_MS = 2200;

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
      className="pointer-events-none fixed inset-0 z-[12] overflow-hidden"
    >
      <AnimatePresence>
        {ripples.map((ripple) => (
          <div
            key={ripple.id}
            style={{ left: ripple.x, top: ripple.y }}
            className="absolute"
          >
            {/* Brief soft central light pulse on click */}
            <motion.span
              initial={{ scale: 0.25, opacity: 0.72 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: 64,
                height: 64,
                marginLeft: -32,
                marginTop: -32,
                background:
                  'radial-gradient(circle, rgba(96, 148, 240, 0.38) 0%, rgba(160, 196, 250, 0.16) 50%, transparent 78%)',
              }}
              className="absolute top-0 left-0 rounded-full will-change-transform"
            />

            {/* Three clearly visible concentric expanding rings */}
            {RINGS.map((ring, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0.06, opacity: ring.initialOpacity }}
                animate={{ scale: 1, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: ring.duration,
                  delay: ring.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  width: ring.size,
                  height: ring.size,
                  marginLeft: -ring.size / 2,
                  marginTop: -ring.size / 2,
                  border: `${ring.width}px solid ${ring.color}`,
                  boxShadow:
                    i === 0
                      ? '0 0 14px rgba(82, 120, 199, 0.18), inset 0 0 18px rgba(130, 175, 245, 0.14)'
                      : '0 0 10px rgba(110, 146, 208, 0.1)',
                  background:
                    i === 0
                      ? 'radial-gradient(circle, transparent 62%, rgba(82, 120, 199, 0.07) 84%, transparent 100%)'
                      : 'transparent',
                }}
                className="absolute top-0 left-0 rounded-full will-change-transform"
              />
            ))}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
