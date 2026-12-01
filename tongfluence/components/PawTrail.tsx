// A trail of paw prints, the mark from the logo, walking across a surface one
// step at a time. Purely decorative: aria-hidden, no pointer events, and
// removed entirely under prefers-reduced-motion (see .tf-paw in globals.css).
//
// `steps` are positions in percent of the container, with the rotation of
// each print; left and right paws alternate either side of the line of travel.
type Step = { x: number; y: number; r: number };

const defaultSteps: Step[] = [
  { x: 4, y: 62, r: 72 },
  { x: 16, y: 30, r: 78 },
  { x: 30, y: 60, r: 70 },
  { x: 44, y: 26, r: 76 },
  { x: 58, y: 56, r: 68 },
  { x: 72, y: 20, r: 74 },
  { x: 86, y: 48, r: 66 },
];

export function PawTrail({
  className = "",
  steps = defaultSteps,
  size = 26,
  opacity = 0.16,
}: {
  className?: string;
  steps?: Step[];
  size?: number;
  opacity?: number;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      {steps.map((s, i) => (
        <svg
          key={`${s.x}-${s.y}`}
          className="tf-paw"
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="currentColor"
          style={
            {
              left: `${s.x}%`,
              top: `${s.y}%`,
              "--i": i,
              "--r": `${s.r}deg`,
              "--o": opacity,
            } as React.CSSProperties
          }
        >
          <ellipse cx="5.2" cy="10.2" rx="2.1" ry="2.8" transform="rotate(-18 5.2 10.2)" />
          <ellipse cx="9.6" cy="6.2" rx="2.1" ry="2.9" transform="rotate(-6 9.6 6.2)" />
          <ellipse cx="14.4" cy="6.2" rx="2.1" ry="2.9" transform="rotate(6 14.4 6.2)" />
          <ellipse cx="18.8" cy="10.2" rx="2.1" ry="2.8" transform="rotate(18 18.8 10.2)" />
          <path d="M12 11.4c-3 0-5.6 2.7-5.6 5.4 0 1.9 1.4 3 3.1 3 1 0 1.7-.4 2.5-.4s1.5.4 2.5.4c1.7 0 3.1-1.1 3.1-3 0-2.7-2.6-5.4-5.6-5.4z" />
        </svg>
      ))}
    </div>
  );
}
