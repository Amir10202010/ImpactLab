import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ивенты",
  description:
    "Предстоящие хакатоны, вебинары и мероприятия ImpactLab. Первый медицинский хакатон уже скоро.",
};

const upcoming = [
  {
    status: "Скоро",
    title: "ImpactLab Hackathon #1",
    date: site.hackathonLabel,
    place: site.hackathonLocation,
    description:
      "Первый медицинский хакатон ImpactLab: команды, менторы и реальные задачи здравоохранения за один интенсивный уикенд.",
    featured: true,
  },
  {
    status: "Анонс позже",
    title: "Серия вебинаров",
    date: "Осень 2026",
    place: "Онлайн",
    description:
      "Встречи с врачами, исследователями и основателями стартапов в сфере здоровья.",
    featured: false,
  },
];

export default function EventsPage() {
  return (
    <PageShell
      eyebrow="Ивенты"
      title={
        <>
          Мероприятия <span className="text-gradient">ImpactLab</span>
        </>
      }
      description="Эта страница будет наполняться по мере анонсов. А пока — то, что уже на горизонте."
    >
      <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
        {upcoming.map((event, i) => (
          <Reveal key={event.title} delay={i * 0.08}>
            <article
              className={`glass relative flex h-full flex-col rounded-3xl p-7 ${
                event.featured ? "glow-ring sm:col-span-2" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan">
                  {event.status}
                </span>
                <span className="text-xs text-faint">
                  {event.date} • {event.place}
                </span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink">
                {event.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                {event.description}
              </p>
              {event.featured && (
                <div className="mt-6">
                  <Button href={site.applyUrl} external size="md">
                    Участвовать
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Button>
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
