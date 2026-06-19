import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50";

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-8 text-base",
};

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-gradient-to-r from-cyan to-indigo shadow-[0_10px_30px_-12px_rgba(37,99,235,0.5)] hover:shadow-[0_16px_40px_-12px_rgba(37,99,235,0.6)] hover:brightness-110",
  secondary:
    "text-ink glass hover:border-cyan/50 hover:bg-surface-2",
  ghost: "text-muted hover:text-ink",
};

function classes(variant: Variant, size: Size, className?: string) {
  return [base, sizes[size], variants[variant], className]
    .filter(Boolean)
    .join(" ");
}

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

/**
 * Pill button rendered as a link. Use `external` for off-site URLs
 * (e.g. the Google Form) — internal routes get Next's <Link>.
 */
export function Button({
  children,
  href,
  external,
  onClick,
  variant = "primary",
  size = "md",
  className,
}: ButtonAsLink) {
  const cls = classes(variant, size, className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={cls}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={cls}>
      {children}
    </Link>
  );
}
