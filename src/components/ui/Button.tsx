import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "link";
type ButtonSize = "sm" | "md" | "lg";

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type NativeButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedButtonProps> & {
    href?: undefined;
  };

type AnchorButtonProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedButtonProps> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = NativeButtonProps | AnchorButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-ink hover:bg-accent-hover font-semibold border border-transparent",
  secondary:
    "bg-surface text-foreground border border-border-strong hover:bg-surface-elevated hover:border-foreground/45 font-medium",
  ghost:
    "bg-transparent text-foreground border border-transparent hover:bg-surface font-medium",
  link: "bg-transparent text-accent-text underline decoration-accent/50 underline-offset-4 hover:decoration-accent font-medium px-0",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3 py-1.5 text-xs",
  md: "min-h-10 px-4 py-2 text-sm",
  lg: "min-h-11 px-5 py-2.5 text-base",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
    ...rest
  } = props;

  const base =
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] transition-colors duration-150 cursor-pointer disabled:pointer-events-none disabled:opacity-50";
  const resolvedSize =
    variant === "link" ? "min-h-10 py-1.5 text-sm" : sizeClasses[size];
  const combined =
    `${base} ${variantClasses[variant]} ${resolvedSize} ${className}`.trim();

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorRest } = rest as Omit<
      AnchorButtonProps,
      keyof SharedButtonProps
    >;
    if (href.startsWith("mailto:")) {
      return (
        <a href={href} className={combined} {...anchorRest}>
          {children}
        </a>
      );
    }
    if (external || href.startsWith("http")) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combined}
          {...anchorRest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combined} {...anchorRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<NativeButtonProps, keyof SharedButtonProps>;
  return (
    <button
      type={buttonRest.type ?? "button"}
      className={combined}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
