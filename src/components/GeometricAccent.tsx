export function GeometricAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Delicate light-grey architectural rings */}
      <circle cx="180" cy="180" r="140" stroke="rgba(32,39,51,0.075)" strokeWidth="1" />
      <circle cx="180" cy="180" r="96" stroke="rgba(82,120,199,0.18)" strokeWidth="1" strokeDasharray="3 6" />
      <circle cx="180" cy="180" r="52" stroke="rgba(32,39,51,0.085)" strokeWidth="1" />
      {/* Precision drafting axes */}
      <line x1="180" y1="16" x2="180" y2="344" stroke="rgba(32,39,51,0.055)" strokeWidth="1" />
      <line x1="16" y1="180" x2="344" y2="180" stroke="rgba(32,39,51,0.055)" strokeWidth="1" />
      {/* Subtle diagonal engineering line */}
      <line x1="68" y1="292" x2="292" y2="68" stroke="rgba(82,120,199,0.14)" strokeWidth="1" />
      {/* Minimal coordinate node markers */}
      <rect x="177" y="177" width="6" height="6" fill="rgba(82,120,199,0.55)" />
      <circle cx="248" cy="112" r="2.5" fill="rgba(32,39,51,0.22)" />
      <circle cx="112" cy="248" r="2.5" fill="rgba(32,39,51,0.18)" />
    </svg>
  );
}
