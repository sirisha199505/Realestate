// Brand marks redrawn from the official NIMZ City brochure logos,
// recoloured to read on the site's dark background.

// Abivya Group — outline skyline
export function AbivyaIcon({ size = 32, color = '#e5e7eb' }) {
  return (
    <svg width={size} height={size * 0.82} viewBox="0 0 73 64" fill="none" aria-hidden="true">
      <g stroke={color} strokeWidth="2.2" strokeLinejoin="miter">
        <path d="M15.3 61V42.5L29.6 33" />
        <path d="M24.3 61V42.5L33 36.5" />
        <path d="M29.6 33V9L38.9 1.2V23.5" />
        <path d="M33.9 61V19L43 27.5V61" />
        <path d="M38.9 11L48.2 19.5V61" />
        <path d="M48.2 37L57.5 43V61" />
      </g>
      <path d="M1 62.6L14 60.6H58.5L71.6 62.6Z" fill={color} />
    </svg>
  );
}

// NIMZ City — "NC" under a house roof
export function NcIcon({ size = 28, className = "" }) {
  return (
    <svg width={size} height={size * 1.18} viewBox="0 0 445 525" className={className} aria-hidden="true">
      <polygon fill="#36C2DA"
        points="8,130 222,7 338,73 338,40 383,40 383,99 437,130 383,130 222,42 70,130" />
      <g fill="#7dd3fc">
        <rect x="198" y="77" width="21" height="21" /><rect x="227" y="77" width="21" height="21" />
        <rect x="198" y="106" width="21" height="21" /><rect x="227" y="106" width="21" height="21" />
      </g>
      <polygon fill="#F4892F" points="8,154 54,154 166,380 166,154 212,154 212,517 166,490 54,265 54,426 8,400" />
      <polygon fill="#F4892F" points="234,154 437,154 437,253 392,227 392,199 279,199 279,439 392,375 392,348 437,323 437,402 234,517" />
    </svg>
  );
}
