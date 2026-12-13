import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export interface OrbitalItem {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  meta: string;
  to: string;
}

interface OrbitConfig {
  rx: number;
  ry: number;
  angleDeg: number;
  speed: number;
  startPhase: number;
}

// Six distinct criss-crossing elliptical orbits in a 920 x 560 coordinate system
const CX = 460;
const CY = 280;

const ORBITS: OrbitConfig[] = [
  { rx: 380, ry: 120, angleDeg: -10, speed: 0.14, startPhase: 0.15 },
  { rx: 355, ry: 130, angleDeg: 22, speed: -0.115, startPhase: 1.45 },
  { rx: 320, ry: 145, angleDeg: -38, speed: 0.105, startPhase: 2.65 },
  { rx: 335, ry: 112, angleDeg: 44, speed: -0.125, startPhase: 3.85 },
  { rx: 285, ry: 170, angleDeg: -72, speed: 0.095, startPhase: 4.9 },
  { rx: 365, ry: 96, angleDeg: 4, speed: -0.105, startPhase: 5.75 },
];

function getOrbitPoint(cfg: OrbitConfig, t: number) {
  const rad = (cfg.angleDeg * Math.PI) / 180;
  const cosA = Math.cos(rad);
  const sinA = Math.sin(rad);
  const ex = cfg.rx * Math.cos(t);
  const ey = cfg.ry * Math.sin(t);
  return {
    x: CX + ex * cosA - ey * sinA,
    y: CY + ex * sinA + ey * cosA,
    depth: Math.sin(t), // -1 (behind sphere) .. +1 (in front)
  };
}

function WireframeGlobe({ sizeClass }: { sizeClass: string }) {
  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      className={`relative flex items-center justify-center rounded-full ${sizeClass}`}
      style={{
        background:
          'radial-gradient(circle at 30% 26%, #FFFFFF 0%, #EBF1FA 28%, #C4D2E8 64%, #8FA3C4 100%)',
        boxShadow:
          '0 26px 52px -18px rgba(32, 39, 51, 0.28), 0 0 64px 8px rgba(96, 142, 224, 0.18), inset -14px -16px 32px rgba(58, 84, 134, 0.34), inset 8px 8px 18px rgba(255, 255, 255, 0.92)',
        border: '1px solid rgba(255, 255, 255, 0.8)',
      }}
    >
      {/* Latitude / Longitude Architectural Meridian Grid */}
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full rounded-full opacity-75"
      >
        {/* Equator & latitude rings */}
        <ellipse cx="100" cy="100" rx="99" ry="30" fill="none" stroke="rgba(42,60,96,0.28)" strokeWidth="0.9" />
        <ellipse cx="100" cy="68" rx="93" ry="20" fill="none" stroke="rgba(42,60,96,0.2)" strokeWidth="0.8" />
        <ellipse cx="100" cy="132" rx="93" ry="20" fill="none" stroke="rgba(42,60,96,0.2)" strokeWidth="0.8" />
        <ellipse cx="100" cy="40" rx="74" ry="12" fill="none" stroke="rgba(42,60,96,0.16)" strokeWidth="0.7" />
        <ellipse cx="100" cy="160" rx="74" ry="12" fill="none" stroke="rgba(42,60,96,0.16)" strokeWidth="0.7" />

        {/* Slowly rotating longitude meridians */}
        <motion.g
          style={{ originX: '100px', originY: '100px' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        >
          <ellipse cx="100" cy="100" rx="28" ry="99" fill="none" stroke="rgba(42,60,96,0.26)" strokeWidth="0.85" />
          <ellipse cx="100" cy="100" rx="58" ry="99" fill="none" stroke="rgba(42,60,96,0.22)" strokeWidth="0.85" />
          <ellipse cx="100" cy="100" rx="84" ry="99" fill="none" stroke="rgba(42,60,96,0.18)" strokeWidth="0.8" />
          <line x1="100" y1="1" x2="100" y2="199" stroke="rgba(42,60,96,0.24)" strokeWidth="0.8" />
        </motion.g>
      </svg>

      {/* Soft glass specular crescent */}
      <div
        className="pointer-events-none absolute top-[15%] left-[18%] h-[24%] w-[34%] -rotate-35 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse, rgba(255,255,255,0.88) 0%, transparent 72%)',
        }}
      />
    </motion.div>
  );
}

export function OrbitalOverview({ items }: { items: OrbitalItem[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const hoveredRef = useRef<number | null>(null);
  const phasesRef = useRef<number[]>(items.map((_, i) => ORBITS[i % ORBITS.length].startPhase));
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    hoveredRef.current = hoveredIdx;
  }, [hoveredIdx]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastTime = performance.now();
    let paused = document.hidden;

    const applyPositions = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (w === 0 || h === 0) return;

      const scaleX = w / 920;
      const scaleY = h / 560;

      for (let i = 0; i < items.length; i++) {
        const el = nodeRefs.current[i];
        if (!el) continue;

        const cfg = ORBITS[i % ORBITS.length];
        const pt = getOrbitPoint(cfg, phasesRef.current[i]);
        const px = pt.x * scaleX;
        const py = pt.y * scaleY;
        const isHovered = hoveredRef.current === i;

        const norm = (pt.depth + 1) / 2;
        const nodeScale = isHovered ? 1.08 : 0.88 + norm * 0.16;
        const opacity = isHovered ? 1 : 0.72 + norm * 0.28;
        const zIndex = isHovered ? 50 : pt.depth >= 0 ? 28 : 8;

        el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) scale(${nodeScale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }
    };

    const tick = (now: number) => {
      if (paused) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReduced) {
        for (let i = 0; i < items.length; i++) {
          const cfg = ORBITS[i % ORBITS.length];
          const factor = hoveredRef.current === i ? 0 : 1;
          phasesRef.current[i] += cfg.speed * dt * factor;
        }
      }

      applyPositions();
      rafId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      paused = document.hidden;
      if (!paused && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    applyPositions();
    window.addEventListener('resize', applyPositions, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', applyPositions);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [items.length]);

  return (
    <div>
      {/* DESKTOP / TABLET: Astronomical Wireframe Globe + All Portfolio Orbits */}
      <div
        ref={stageRef}
        className="relative mx-auto hidden h-[500px] w-full max-w-[920px] md:block lg:h-[560px]"
      >
        {/* Intersecting tilted orbital paths */}
        <svg
          viewBox="0 0 920 560"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {items.map((item, idx) => {
            const cfg = ORBITS[idx % ORBITS.length];
            const active = hoveredIdx === idx;
            return (
              <ellipse
                key={item.to}
                cx={CX}
                cy={CY}
                rx={cfg.rx}
                ry={cfg.ry}
                transform={`rotate(${cfg.angleDeg} ${CX} ${CY})`}
                fill="none"
                stroke={
                  active
                    ? 'rgba(82, 120, 199, 0.72)'
                    : 'rgba(116, 134, 164, 0.34)'
                }
                strokeWidth={active ? 1.8 : 1.05}
                style={{ transition: 'stroke 240ms ease, stroke-width 240ms ease' }}
              />
            );
          })}
        </svg>

        {/* Central Metallic Wireframe Globe */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-[18] -translate-x-1/2 -translate-y-1/2">
          <WireframeGlobe sizeClass="h-44 w-44 lg:h-56 lg:w-56" />
        </div>

        {/* Orbiting Planet Nodes + Compact Glass Label Pills */}
        {items.map((item, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <div
              key={item.to}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              onPointerEnter={() => setHoveredIdx(idx)}
              onPointerLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              style={{ position: 'absolute', top: 0, left: 0, willChange: 'transform, opacity' }}
              className="orbital-node"
            >
              <Link
                to={item.to}
                className={`group flex items-center gap-2.5 rounded-full border bg-white/92 py-1.5 pr-4 pl-2 backdrop-blur-md transition-all duration-200 ${
                  isHovered
                    ? 'border-accent shadow-[0_14px_30px_-10px_rgba(82,120,199,0.34)]'
                    : 'border-strong shadow-[0_8px_22px_-12px_rgba(32,39,51,0.2)] hover:border-accent/60'
                }`}
              >
                {/* Metallic Planet Sphere Node */}
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/90 font-mono text-[9px] font-semibold text-ink/80"
                  style={{
                    background: isHovered
                      ? 'radial-gradient(circle at 32% 30%, #FFFFFF 0%, #8CB4F5 55%, #5278C7 100%)'
                      : 'radial-gradient(circle at 32% 30%, #FFFFFF 0%, #D9E3F2 58%, #98ACC9 100%)',
                    boxShadow: 'inset -2px -2px 4px rgba(58,84,134,0.22)',
                  }}
                >
                  {item.index}
                </span>

                <span
                  className={`font-serif text-[16px] font-normal whitespace-nowrap transition-colors ${
                    isHovered ? 'text-accent' : 'text-ink'
                  }`}
                >
                  {item.title}
                </span>

                <ArrowUpRight
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                    isHovered ? 'translate-x-0.5 -translate-y-0.5 text-accent' : 'text-faint'
                  }`}
                  aria-hidden="true"
                />
              </Link>

              {/* Expanded glass preview card on hover */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute top-full left-1/2 mt-2.5 w-[240px] -translate-x-1/2 border border-accent/45 bg-white/96 p-4 shadow-[0_18px_38px_-14px_rgba(32,39,51,0.22)] backdrop-blur-md"
                  >
                    <p className="framer-eyebrow text-[9.5px]">
                      {item.index} / {item.eyebrow}
                    </p>
                    <p className="mt-1.5 font-sans text-[12px] leading-[1.55] text-muted">
                      {item.description}
                    </p>
                    <p className="mt-2 font-mono text-[10.5px] font-medium text-accent">
                      {item.meta} →
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* MOBILE: Central wireframe globe + readable grid of ALL portfolio sections */}
      <div className="flex flex-col items-center gap-8 md:hidden">
        <WireframeGlobe sizeClass="h-36 w-36" />

        <div className="grid w-full gap-3.5 sm:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group flex flex-col justify-between border border-hairline bg-white/92 p-5 shadow-[0_6px_20px_-14px_rgba(32,39,51,0.14)] transition-colors hover:border-accent"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="framer-eyebrow text-[10px]">
                    {item.index} / {item.eyebrow}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-faint group-hover:text-accent" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-serif text-[21px] font-normal text-ink group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-sans text-[12.5px] leading-[1.6] text-muted">
                  {item.description}
                </p>
              </div>
              <p className="mt-3 font-mono text-[10.5px] font-medium text-accent">
                {item.meta} →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
