import { motion } from 'framer-motion';

const NODES = [
  { left: '12%', top: '24%', size: 4, duration: 14, delay: 0 },
  { left: '28%', top: '68%', size: 3, duration: 18, delay: 1.5 },
  { left: '54%', top: '18%', size: 3, duration: 16, delay: 0.8 },
  { left: '72%', top: '76%', size: 4, duration: 20, delay: 2.2 },
  { left: '86%', top: '34%', size: 3, duration: 15, delay: 1.1 },
  { left: '42%', top: '82%', size: 3, duration: 19, delay: 0.4 },
];

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slow-moving blue-grey ambient lighting washes */}
      <div className="ambient-wash ambient-wash-a" />
      <div className="ambient-wash ambient-wash-b" />

      {/* Delicate flowing architectural curves */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="ambient-curves absolute inset-0 h-full w-full"
      >
        <path
          d="M-120 260 C 260 180, 560 360, 940 240 C 1180 165, 1340 210, 1560 180"
          fill="none"
          stroke="rgba(82,120,199,0.085)"
          strokeWidth="1"
        />
        <path
          d="M-100 540 C 220 440, 620 620, 1020 480 C 1220 410, 1380 460, 1560 420"
          fill="none"
          stroke="rgba(32,39,51,0.05)"
          strokeWidth="1"
        />
        <path
          d="M-80 740 C 300 660, 720 820, 1140 690 C 1300 640, 1420 670, 1560 640"
          fill="none"
          stroke="rgba(82,120,199,0.055)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
      </svg>

      {/* Low-opacity slowly floating micro nodes */}
      {NODES.map((node, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full border border-accent/25 bg-accent/15"
          style={{
            left: node.left,
            top: node.top,
            width: node.size,
            height: node.size,
          }}
          animate={{
            y: [0, -18, 0],
            x: [0, i % 2 === 0 ? 8 : -8, 0],
            opacity: [0.22, 0.55, 0.22],
          }}
          transition={{
            duration: node.duration,
            delay: node.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
