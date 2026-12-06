import type { ReactNode } from "react";

export interface ContainerProps {
  children: ReactNode;
  size?: "narrow" | "default" | "wide";
  as?: "div" | "section" | "article";
  className?: string;
}

const sizeClasses: Record<NonNullable<ContainerProps["size"]>, string> = {
  narrow: "max-w-[var(--container-narrow)]",
  default: "max-w-[var(--container-max)]",
  wide: "max-w-[84rem]",
};

export function Container({
  children,
  size = "default",
  as: Component = "div",
  className = "",
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-full px-[var(--space-gutter)] ${sizeClasses[size]} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
