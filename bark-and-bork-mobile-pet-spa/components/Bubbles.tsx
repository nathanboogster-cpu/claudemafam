// Decorative soap bubbles, after the bubble bath in the Bark and Bork logo.
// Purely ambient: hidden from assistive tech, never intercepts clicks, and
// stands still for visitors who ask for reduced motion.
const heroBubbles = [
  { left: "-2.5rem", top: "5rem", size: 150, drift: "11s", delay: "0s", show: "" },
  { left: "44%", top: "1.5rem", size: 54, drift: "8s", delay: "-3s", show: "hidden lg:block" },
  { left: "47%", top: "58%", size: 92, drift: "10s", delay: "-5s", show: "hidden lg:block" },
  { left: "40%", top: "80%", size: 30, drift: "7s", delay: "-2s", show: "hidden lg:block" },
  { left: "82%", top: "0.75rem", size: 36, drift: "9s", delay: "-6s", show: "" },
  { left: "calc(100% - 4rem)", top: "62%", size: 110, drift: "12s", delay: "-4s", show: "hidden sm:block" },
] as const;

export function HeroBubbles() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {heroBubbles.map((b) => (
        <span
          key={`${b.left}-${b.top}`}
          className={`bb-bubble ${b.show}`}
          style={{ left: b.left, top: b.top, width: b.size, height: b.size, ["--bb-drift" as string]: b.drift, animationDelay: b.delay }}
        />
      ))}
    </div>
  );
}
