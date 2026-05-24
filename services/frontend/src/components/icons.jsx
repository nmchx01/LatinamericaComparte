// Centralized SVG icon set — stroke-based, 24×24 viewBox

export function XIcon({ size = 20, className = "", strokeWidth = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function MenuIcon({ size = 22, className = "", strokeWidth = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" className={className} aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export function SendIcon({ size = 18, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 16, className = "", strokeWidth = 2.5 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, className = "", strokeWidth = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 16, className = "", strokeWidth = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

export function MailIcon({ size = 20, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function GlobeIcon({ size = 22, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

export function UserIcon({ size = 20, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function TagIcon({ size = 20, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  );
}

export function PhoneIcon({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l1.84-1.84a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

// ── Country flags (simplified SVG stripes) ──────────────────────────────────

export function FlagColombia({ size = 24 }) {
  const h = Math.round(size * 0.667);
  return (
    <svg width={size} height={h} viewBox="0 0 3 2" role="img" aria-label="Bandera de Colombia" style={{ borderRadius: 2, display: "block" }}>
      <rect width="3" height="1"   y="0"   fill="#FCD116" />
      <rect width="3" height="0.5" y="1"   fill="#003087" />
      <rect width="3" height="0.5" y="1.5" fill="#CE1126" />
    </svg>
  );
}

export function FlagEcuador({ size = 24 }) {
  const h = Math.round(size * 0.667);
  return (
    <svg width={size} height={h} viewBox="0 0 3 2" role="img" aria-label="Bandera de Ecuador" style={{ borderRadius: 2, display: "block" }}>
      <rect width="3" height="1"   y="0"   fill="#FFD100" />
      <rect width="3" height="0.5" y="1"   fill="#003580" />
      <rect width="3" height="0.5" y="1.5" fill="#D52B1E" />
    </svg>
  );
}

export function FlagChile({ size = 24 }) {
  const h = Math.round(size * 0.667);
  return (
    <svg width={size} height={h} viewBox="0 0 3 2" role="img" aria-label="Bandera de Chile" style={{ borderRadius: 2, display: "block" }}>
      <rect width="3" height="1" y="0" fill="#FFFFFF" />
      <rect width="3" height="1" y="1" fill="#D52B1E" />
      <rect width="1" height="1" y="0" fill="#0039A6" />
      <polygon points="0.5,0.18 0.59,0.45 0.86,0.45 0.64,0.62 0.72,0.88 0.5,0.72 0.28,0.88 0.36,0.62 0.14,0.45 0.41,0.45" fill="#FFFFFF" />
    </svg>
  );
}

export function FlagArgentina({ size = 24 }) {
  const h = Math.round(size * 0.667);
  return (
    <svg width={size} height={h} viewBox="0 0 3 2" role="img" aria-label="Bandera de Argentina" style={{ borderRadius: 2, display: "block" }}>
      <rect width="3" height="0.667" y="0"     fill="#74ACDF" />
      <rect width="3" height="0.667" y="0.667" fill="#FFFFFF" />
      <rect width="3" height="0.667" y="1.333" fill="#74ACDF" />
    </svg>
  );
}

export function FlagLatam({ size = 24 }) {
  return <GlobeIcon size={size} />;
}
