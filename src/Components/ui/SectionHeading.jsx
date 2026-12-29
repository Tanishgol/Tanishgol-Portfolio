import FadeIn from "./FadeIn";

export default function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  const alignment = align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <FadeIn>
      <div className={`mb-10 flex flex-col gap-3 ${alignment}`}>
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
        ) : null}
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
        {subtitle ? <p className="max-w-2xl text-base leading-relaxed text-muted">{subtitle}</p> : null}
      </div>
    </FadeIn>
  );
}
