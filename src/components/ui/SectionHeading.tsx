export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: HeadingTag = "h2",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "mx-auto text-center items-center" : "text-left";

  return (
    <div className={`flex flex-col gap-3 ${alignClass} ${className}`.trim()}>
      {eyebrow ? (
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
          {eyebrow}
        </p>
      ) : null}
      <HeadingTag className="font-display text-2xl font-semibold tracking-tight text-foreground [text-wrap:balance] sm:text-3xl">
        {title}
      </HeadingTag>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-muted [text-wrap:pretty]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
