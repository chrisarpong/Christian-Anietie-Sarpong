import type { ReactNode } from "react";

export interface CardProps {
  children: ReactNode;
  interactive?: boolean;
  as?: "div" | "article" | "section" | "li";
  className?: string;
}

export function Card({
  children,
  interactive = false,
  as: Component = "div",
  className = "",
}: CardProps) {
  const interactiveClasses = interactive
    ? "transition-[border-color,background-color] duration-200 hover:border-border-strong hover:bg-surface-elevated"
    : "";

  return (
    <Component
      className={`rounded-[var(--radius-lg)] border border-border bg-surface p-6 ${interactiveClasses} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}

export function CardHeader({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`space-y-1.5 ${className}`.trim()}>{children}</div>;
}

export function CardTitle({
  children,
  as: Component = "h3",
  className = "",
  id,
}: {
  children: ReactNode;
  as?: "h2" | "h3" | "h4";
  className?: string;
  id?: string;
}) {
  return (
    <Component
      className={`font-display text-lg font-semibold tracking-tight text-foreground [text-wrap:balance] ${className}`.trim()}
      id={id}
    >
      {children}
    </Component>
  );
}

export function CardDescription({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-sm leading-relaxed text-muted [text-wrap:pretty] ${className}`.trim()}
    >
      {children}
    </p>
  );
}

export function CardContent({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mt-4 ${className}`.trim()}>{children}</div>;
}

export function CardFooter({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4 ${className}`.trim()}
    >
      {children}
    </div>
  );
}
