import Image from "next/image";
import Link from "next/link";

/**
 * ImpactLab logo: the real brand mark (flask + "IMPACT LAB" on a light-blue
 * disc, transparent corners) paired with a legible wordmark for small sizes.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="ImpactLab — на главную"
      className={`group inline-flex items-center gap-2.5 ${className ?? ""}`}
    >
      <Image
        src="/logo.png"
        alt="ImpactLab"
        width={36}
        height={36}
        priority
        className="h-9 w-9 transition-transform duration-300 group-hover:scale-105"
      />
      <span className="text-lg font-semibold tracking-tight text-ink">
        Impact<span className="text-gradient">Lab</span>
      </span>
    </Link>
  );
}
