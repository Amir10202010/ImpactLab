import { pillars } from "@/lib/site";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function WhatWeDo() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Чем мы занимаемся"
          title={
            <>
              Четыре направления —{" "}
              <span className="text-gradient">один импакт</span>
            </>
          }
          description="От интенсивных хакатонов до тёплого комьюнити: всё, что мы делаем, готовит молодых людей к реальной работе в здравоохранении."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <article className="group glass relative h-full overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40">
                {/* hover glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-cyan/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan/20 to-indigo/20 text-cyan ring-1 ring-inset ring-cyan/20">
                  <Icon name={pillar.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.18em] text-faint">
                  {pillar.en}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
