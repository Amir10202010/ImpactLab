"use client";

import { motion, useReducedMotion } from "motion/react";
import { timeline, site } from "@/lib/site";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { EASE } from "@/lib/motion";

function stageStatus(start: string, end: string) {
  const now = Date.now();
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (now < s) return { label: "Скоро", tone: "text-faint bg-surface-2 border-border" };
  if (now > e) return { label: "Завершено", tone: "text-faint bg-surface-2 border-border" };
  return { label: "Идёт сейчас", tone: "text-cyan bg-cyan/10 border-cyan/30" };
}

export function Timeline() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="timeline" className="relative scroll-mt-24 py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(59,130,246,0.12),transparent)] blur-2xl"
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Как это устроено"
          title={
            <>
              Три шага до{" "}
              <span className="text-gradient">финала на сцене</span>
            </>
          }
          description="От регистрации до защиты проекта перед жюри — вот путь, который проходит каждая команда ImpactLab Hackathon."
        />

        <div className="relative mt-16">
          {/* connecting line */}
          <div
            aria-hidden
            className="absolute left-6 top-2 h-[calc(100%-1rem)] w-px bg-border sm:left-1/2 sm:top-6 sm:h-px sm:w-[calc(100%-1rem)] sm:-translate-x-1/2"
          />
          <motion.div
            aria-hidden
            className="absolute left-6 top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-cyan to-indigo sm:left-1/2 sm:top-6 sm:h-px sm:w-[calc(100%-1rem)] sm:origin-left sm:-translate-x-1/2 sm:bg-gradient-to-r"
            initial={reduceMotion ? undefined : { scaleY: 0, scaleX: 1 }}
            whileInView={
              reduceMotion ? undefined : { scaleY: 1, scaleX: 1 }
            }
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: EASE }}
          />

          <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {timeline.map((stage, i) => {
              const status = stageStatus(stage.start, stage.end);
              return (
                <Reveal key={stage.title} delay={i * 0.12}>
                  <div className="relative pl-16 sm:pl-0 sm:pt-16 sm:text-center">
                    {/* dot marker */}
                    <span className="absolute left-3 top-1 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full border-2 border-cyan bg-bg font-mono text-[0.65rem] font-semibold text-cyan sm:left-1/2 sm:top-0">
                      {i + 1}
                    </span>

                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${status.tone}`}
                    >
                      {status.label}
                    </span>

                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-faint">
                      {stage.dateRange}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:mx-auto sm:max-w-xs">
                      {stage.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-16 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
            <p className="text-sm text-muted">
              Регистрация открыта — команда и идея не обязательны.
            </p>
            <Button href={site.applyUrl} external size="md">
              Зарегистрироваться
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
