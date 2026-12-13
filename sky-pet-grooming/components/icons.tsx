const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function CheckIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function HomeIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <path d="M3 11 12 4l9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-5h4v5" />
    </svg>
  );
}

export function ShieldIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function LeafIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" />
      <path d="M5 19 13 11" />
    </svg>
  );
}

export function PawIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <path d="M12 13c-3 0-5.5 3-5.5 5 0 1.4 1 2 2.3 2 1.3 0 2-.6 3.2-.6s1.9.6 3.2.6c1.3 0 2.3-.6 2.3-2 0-2-2.5-5-5.5-5z" />
      <circle cx="6" cy="10" r="1.8" />
      <circle cx="9.5" cy="6" r="1.8" />
      <circle cx="14.5" cy="6" r="1.8" />
      <circle cx="18" cy="10" r="1.8" />
    </svg>
  );
}

// The paw from the logo, filled. Decorative only: a faint watermark, or the
// mark on the slogan chip.
export function PawMark({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} style={style} aria-hidden="true" focusable="false">
      <ellipse cx="13" cy="27" rx="6.5" ry="9" transform="rotate(-18 13 27)" />
      <ellipse cx="26" cy="15" rx="6.8" ry="9.5" transform="rotate(-6 26 15)" />
      <ellipse cx="40" cy="15" rx="6.8" ry="9.5" transform="rotate(6 40 15)" />
      <ellipse cx="52" cy="27" rx="6.5" ry="9" transform="rotate(18 52 27)" />
      <path d="M32 29c9 0 18 9.5 18 18.5 0 6.5-5 9.5-9.5 9.5-3.5 0-5.5-1.5-8.5-1.5s-5 1.5-8.5 1.5C19 57 14 54 14 47.5 14 38.5 23 29 32 29z" />
    </svg>
  );
}

export function PinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.3" />
    </svg>
  );
}

// Icons for the four verified pillars, in site-data order.
export const pillarIcons = [HomeIcon, ShieldIcon, LeafIcon, PawIcon] as const;
