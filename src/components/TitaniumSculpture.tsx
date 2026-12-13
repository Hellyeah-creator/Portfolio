import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Lightweight, pointer-reactive 3D-perspective titanium orbital sculpture.
 * Uses pure GPU-accelerated CSS/SVG transforms (no heavy WebGL bundle).
 */
export function TitaniumSculpture() {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-16, 16]), {
    stiffness: 120,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [14, -14]), {
    stiffness: 120,
    damping: 22,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      aria-hidden="true"
      className="relative flex aspect-square w-full max-w-[340px] items-center justify-center select-none"
    >
      {/* Soft ivory-blue studio pedestal halo */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(82,120,199,0.16) 0%, rgba(162,196,248,0.08) 45%, transparent 72%)',
          filter: 'blur(20px)',
        }}
      />

      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 800, transformStyle: 'preserve-3d' }}
        className="relative flex h-full w-full items-center justify-center"
      >
        {/* Outer latitude orbital ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="absolute h-[86%] w-[86%] rounded-full border border-ink/12"
          style={{
            transform: 'rotateX(68deg)',
            boxShadow: 'inset 0 0 18px rgba(82,120,199,0.08)',
          }}
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent/80" />
        </motion.div>

        {/* Secondary inclined silver-blue ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="absolute h-[76%] w-[76%] rounded-full border border-dashed border-accent/35"
          style={{
            transform: 'rotateY(58deg) rotateX(24deg)',
          }}
        >
          <span className="absolute top-1/2 -right-1 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-ink/45" />
        </motion.div>

        {/* Third vertical drafting meridian */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute h-[64%] w-[64%] rounded-full border border-ink/10"
          style={{
            transform: 'rotateY(-62deg) rotateX(-18deg)',
          }}
        />

        {/* Central brushed titanium metallic sphere */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative h-24 w-24 rounded-full border border-white/80 sm:h-28 sm:w-28"
          style={{
            background:
              'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #EEF2F8 36%, #CBD6E6 74%, #9FB1CE 100%)',
            boxShadow:
              '0 18px 38px -12px rgba(32,39,51,0.18), inset -8px -10px 18px rgba(82,120,199,0.22), inset 4px 4px 10px rgba(255,255,255,0.9)',
          }}
        />
      </motion.div>
    </div>
  );
}
