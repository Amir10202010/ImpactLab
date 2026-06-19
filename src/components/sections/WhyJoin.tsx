import { reasons } from "@/lib/site";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function WhyJoin() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Почему стоит присоединиться"
          title={
            <>
              Это не строчка в резюме.{" "}
              <span className="text-gradient">Это трамплин.</span>
            </>
          }
          description="Вы получаете то, чего не даёт ни один урок: ответственность, команду и результат, которым можно гордиться."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={(i % 2) * 0.08}>
              <article className="glass relative flex h-full items-start gap-5 rounded-3xl p-7">
                <div className="shrink-0">
                  <div className="text-gradient font-mono text-3xl font-semibold tracking-tight sm:text-4xl">
                    {reason.stat}
                  </div>
                  <div className="mt-1 text-[0.7rem] uppercase tracking-[0.16em] text-faint">
                    {reason.statLabel}
                  </div>
                </div>
                <div className="border-l border-border pl-5">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {reason.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
