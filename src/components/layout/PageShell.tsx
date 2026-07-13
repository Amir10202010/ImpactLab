import type { ReactNode } from "react";
import { Reveal } from "../ui/Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
};

/**
 * Shared shell for the secondary pages (events / sponsors / contacts).
 * Handles top spacing under the fixed navbar and a consistent page header,
 * so each page only provides its own body content.
 */
export function PageShell({ eyebrow, title, description, children }: Props) {
  return (
    <div className="bg-grid relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-80 w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(125,211,252,0.14),transparent)] blur-2xl"
      />
      <div aria-hidden className="noise pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
        <header className="mx-auto max-w-2xl text-center">
          <Reveal>
            {eyebrow && (
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-cyan">
                {eyebrow}
              </span>
            )}
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              {title}
            </h1>
            {description && (
              <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
                {description}
              </p>
            )}
          </Reveal>
        </header>

        {children && <div className="mt-16">{children}</div>}
      </div>
    </div>
  );
}
