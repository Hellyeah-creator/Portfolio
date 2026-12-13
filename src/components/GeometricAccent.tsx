export function GeometricAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle architectural concentric rings */}
      <circle cx="180" cy="180" r="140" stroke="rgba(232,236,242,0.06)" strokeWidth="1" />
      <circle cx="180" cy="180" r="96" stroke="rgba(108,142,255,0.14)" strokeWidth="1" strokeDasharray="3 6" />
      <circle cx="180" cy="180" r="52" stroke="rgba(232,236,242,0.08)" strokeWidth="1" />
      {/* Precision crosshair axes */}
      <line x1="180" y1="16" x2="180" y2="344" stroke="rgba(232,236,242,0.05)" strokeWidth="1" />
      <line x1="16" y1="180" x2="344" y2="180" stroke="rgba(232,236,242,0.05)" strokeWidth="1" />
      {/* Diagonal blueprint vector */}
      <line x1="68" y1="292" x2="292" y2="68" stroke="rgba(108,142,255,0.12)" strokeWidth="1" />
      {/* Coordinate node markers */}
      <rect x="177" y="177" width="6" height="6" fill="rgba(108,142,255,0.55)" />
      <circle cx="248" cy="112" r="2.5" fill="rgba(232,236,242,0.28)" />
      <circle cx="112" cy="248" r="2.5" fill="rgba(232,236,242,0.22)" />
    </svg>
  );
}
