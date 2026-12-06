import type { ReactNode } from "react";

export interface BadgeProps {
  children: ReactNode;
  variant?: "neutral" | "accent" | "outline";
  className?: string;
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  neutral: "bg-surface-elevated text-foreground border border-border",
  accent:
    "bg-accent-subtle text-accent-text border border-accent/35 font-medium",
  outline: "bg-transparent text-muted border border-border-strong",
};

export function Badge({
  children,
  variant = "neutral",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] px-2.5 py-1 font-mono text-xs tracking-wide ${variantClasses[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
