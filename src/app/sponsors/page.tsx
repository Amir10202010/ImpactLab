import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Партнёры",
  description:
    "Станьте партнёром ImpactLab и поддержите новое поколение специалистов в здравоохранении Казахстана.",
};

const perks = [
  {
    title: "Доступ к талантам",
    description:
      "Знакомство с самыми мотивированными школьниками и студентами страны ещё до того, как они выйдут на рынок.",
  },
  {
    title: "Бренд рядом с импактом",
    description:
      "Ассоциация вашей компании с медициной, образованием и реальными социальными изменениями.",
  },
  {
    title: "Контент и охваты",
    description:
      "Упоминания на мероприятиях, в соцсетях и материалах — там, где собирается наша аудитория.",
  },
];

export default function SponsorsPage() {
  return (
    <PageShell
      eyebrow="Партнёрам"
      title={
        <>
          Инвестируйте в{" "}
          <span className="text-gradient">будущее медицины</span>
        </>
      }
      description="Партнёрство с ImpactLab — это вклад в новое поколение специалистов здравоохранения Казахстана. Мы открыты к разным форматам сотрудничества."
    >
      <div className="mx-auto max-w-4xl">
        <div className="grid gap-4 sm:grid-cols-3">
          {perks.map((perk, i) => (
            <Reveal key={perk.title} delay={i * 0.08}>
              <article className="glass h-full rounded-2xl p-6">
                <h2 className="text-lg font-semibold tracking-tight text-ink">
                  {perk.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {perk.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="glass glow-ring mt-10 flex flex-col items-center gap-5 rounded-3xl p-10 text-center">
            <p className="max-w-lg text-pretty text-lg text-ink">
              Хотите обсудить партнёрство или спонсорство первого хакатона?
              Напишите нам — пришлём презентацию и форматы.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href={`mailto:${site.contacts.email}`} size="lg">
                Написать на почту
              </Button>
              <Button href="/contacts" variant="secondary" size="lg">
                Все контакты
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </PageShell>
  );
}
