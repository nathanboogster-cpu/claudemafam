// Eyebrow, heading and the bone rule from the logo.
export function SectionHeading({
  eyebrow,
  title,
  intro,
  as: Tag = "h2",
  center = false,
  onDark = false,
  id,
}: {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  as?: "h1" | "h2";
  center?: boolean;
  onDark?: boolean;
  id?: string;
}) {
  return (
    <div className={`reveal max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`mb-3 text-sm font-bold uppercase tracking-[0.18em] ${onDark ? "text-amber" : "text-denim"}`}>{eyebrow}</p>
      )}
      <Tag id={id} className={`text-3xl font-semibold leading-tight sm:text-4xl ${onDark ? "text-white" : "text-ink"}`}>
        {title}
      </Tag>
      <div className={`bone-rule mt-4 ${center ? "mx-auto" : ""}`} aria-hidden />
      {intro && <p className={`mt-5 text-lg ${onDark ? "text-white/85" : "text-ink-soft"}`}>{intro}</p>}
    </div>
  );
}
