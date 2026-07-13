import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site, timeline } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ивенты",
  description:
    "ImpactLab Hackathon: регистрация, онлайн-тур и оффлайн-тур в Астане. Все даты и этапы медицинского хакатона.",
};

export default function EventsPage() {
  return (
    <PageShell
      eyebrow="Ивенты"
      title={
        <>
          Impact<span className="text-gradient">Lab</span> Hackathon
        </>
      }
      description="Медицинский хакатон: команды, менторы и реальные задачи здравоохранения. Ниже — все этапы и даты."
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <article className="glass glow-ring relative flex h-full flex-col rounded-3xl p-7 sm:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan">
                Регистрация открыта
              </span>
              <span className="text-xs text-faint">{site.hackathonLocation}</span>
            </div>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Регистрация на ImpactLab Hackathon
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Хочешь создать свой проект, поработать в команде, решить
              реальную проблему и презентовать идею перед жюри? Тогда этот
              хакатон для тебя. За время мероприятия участники придумают
              идею, разработают решение, создадут прототип и защитят свой
              проект. Тебя ждут новые знакомства, полезный опыт, командная
              работа, сертификаты, призы и атмосфера настоящего
              стартап-соревнования. Неважно, есть ли у тебя команда или
              готовая идея — главное желание создавать, учиться и
              действовать.
            </p>
            <div className="mt-6">
              <Button href={site.applyUrl} external size="md">
                Зарегистрироваться
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Button>
            </div>
          </article>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {timeline.map((stage, i) => (
            <Reveal key={stage.title} delay={i * 0.08}>
              <article className="glass flex h-full flex-col rounded-2xl p-6">
                <span className="font-mono text-xs text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                  {stage.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-cyan/80">
                  {stage.dateRange}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {stage.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
