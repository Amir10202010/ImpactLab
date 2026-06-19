import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
};

/** Consistent section header: small eyebrow, large title, supporting copy. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: Props) {
  const alignment =
    align === "center" ? "mx-auto text-center items-center" : "items-start text-left";

  return (
    <Reveal>
      <div className={`flex max-w-2xl flex-col ${alignment}`}>
        {eyebrow && (
          <span className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-cyan">
            {eyebrow}
          </span>
        )}
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mt-5 text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}
