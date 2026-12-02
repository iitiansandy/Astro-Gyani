export function CelestialMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 420" fill="none" aria-hidden="true" className={className}>
      <circle cx="210" cy="210" r="158" stroke="currentColor" strokeOpacity="0.28" />
      <circle cx="210" cy="210" r="104" stroke="currentColor" strokeOpacity="0.16" />
      <ellipse
        cx="210"
        cy="210"
        rx="190"
        ry="74"
        stroke="currentColor"
        strokeOpacity="0.4"
        transform="rotate(-28 210 210)"
      />
      <circle cx="332" cy="128" r="5" fill="currentColor" />
      <circle cx="86" cy="246" r="3" fill="currentColor" opacity="0.75" />
      <path
        d="M188 132a52 52 0 1 0 52 90 40 40 0 1 1-52-90Z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}
