// Small inline SVG icons. All decorative: the text next to them carries the
// meaning, so each is aria-hidden.
type IconProps = { className?: string };
const base = { "aria-hidden": true, focusable: false, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const PhoneIcon = ({ className = "h-5 w-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export const ChatIcon = ({ className = "h-5 w-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.6-.8L3 21l1.9-5.1A8.4 8.4 0 1 1 21 11.5z" />
    <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
  </svg>
);

export const PinIcon = ({ className = "h-5 w-5" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const ClockIcon = ({ className = "h-5 w-5" }: IconProps) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

export const MailIcon = ({ className = "h-5 w-5" }: IconProps) => (
  <svg {...base} className={className}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

export const ArrowIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const CheckIcon = ({ className = "h-5 w-5" }: IconProps) => (
  <svg {...base} strokeWidth={3} className={className}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export const MenuIcon = ({ className = "h-6 w-6" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);

export const CloseIcon = ({ className = "h-6 w-6" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export const ChevronIcon = ({ className = "h-4 w-4" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const StarIcon = ({ className = "h-5 w-5" }: IconProps) => (
  <svg aria-hidden focusable={false} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z" />
  </svg>
);

// The paw from the logo.
export const PawIcon = ({ className = "h-5 w-5" }: IconProps) => (
  <svg aria-hidden focusable={false} viewBox="0 0 64 64" fill="currentColor" className={className}>
    <ellipse cx="13" cy="27" rx="6.5" ry="9" transform="rotate(-18 13 27)" />
    <ellipse cx="26" cy="15" rx="6.8" ry="9.5" transform="rotate(-6 26 15)" />
    <ellipse cx="40" cy="15" rx="6.8" ry="9.5" transform="rotate(6 40 15)" />
    <ellipse cx="52" cy="27" rx="6.5" ry="9" transform="rotate(18 52 27)" />
    <path d="M32 29c9 0 18 9.5 18 18.5 0 6.500-5 9.500-9.500 9.500-3.500 0-5.500-1.500-8.500-1.500s-5 1.500-8.500 1.500C19 57 14 54 14 47.500 14 38.500 23 29 32 29z" />
  </svg>
);

export const ScissorsIcon = ({ className = "h-6 w-6" }: IconProps) => (
  <svg {...base} className={className}>
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M20 4 8.1 15.900M14.500 14.500 20 20M8.100 8.100 12 12" />
  </svg>
);

export const DropIcon = ({ className = "h-6 w-6" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M12 2.700s6 6.300 6 11.300a6 6 0 0 1-12 0c0-5 6-11.300 6-11.300z" />
  </svg>
);

export const HeartIcon = ({ className = "h-6 w-6" }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M20.800 5.600a5.500 5.500 0 0 0-7.800 0L12 6.700l-1-1.100a5.500 5.500 0 0 0-7.800 7.800l8.800 8.800 8.800-8.800a5.500 5.500 0 0 0 0-7.800z" />
  </svg>
);
