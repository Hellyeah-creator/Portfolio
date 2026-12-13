import { motion } from 'framer-motion';

export function GeometricAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Slowly rotating outer orbital ring */}
      <motion.g
        style={{ originX: '180px', originY: '180px' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
      >
        <circle
          cx="180"
          cy="180"
          r="142"
          stroke="rgba(32,39,51,0.08)"
          strokeWidth="1"
          strokeDasharray="2 7"
        />
        <circle cx="322" cy="180" r="3" fill="rgba(82,120,199,0.55)" />
        <circle cx="38" cy="180" r="2" fill="rgba(32,39,51,0.22)" />
      </motion.g>

      {/* Counter-rotating middle dashed ring */}
      <motion.g
        style={{ originX: '180px', originY: '180px' }}
        animate={{ rotate: -360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      >
        <circle
          cx="180"
          cy="180"
          r="98"
          stroke="rgba(82,120,199,0.22)"
          strokeWidth="1"
          strokeDasharray="5 8"
        />
        <circle cx="180" cy="82" r="2.5" fill="rgba(82,120,199,0.65)" />
      </motion.g>

      {/* Static inner ring */}
      <circle cx="180" cy="180" r="54" stroke="rgba(32,39,51,0.09)" strokeWidth="1" />

      {/* Precision drafting axes */}
      <line x1="180" y1="16" x2="180" y2="344" stroke="rgba(32,39,51,0.055)" strokeWidth="1" />
      <line x1="16" y1="180" x2="344" y2="180" stroke="rgba(32,39,51,0.055)" strokeWidth="1" />

      {/* Subtle diagonal engineering vector */}
      <line x1="68" y1="292" x2="292" y2="68" stroke="rgba(82,120,199,0.16)" strokeWidth="1" />

      {/* Gently pulsing center coordinate marker */}
      <motion.rect
        x="176.5"
        y="176.5"
        width="7"
        height="7"
        fill="rgba(82,120,199,0.55)"
        animate={{ opacity: [0.45, 0.95, 0.45] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="248" cy="112" r="2.5" fill="rgba(32,39,51,0.22)" />
      <circle cx="112" cy="248" r="2.5" fill="rgba(32,39,51,0.18)" />
    </svg>
  );
}
