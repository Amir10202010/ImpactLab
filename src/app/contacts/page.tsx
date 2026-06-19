import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Свяжитесь с командой ImpactLab: почта, Instagram, Telegram. Подайте заявку и присоединяйтесь к команде.",
};

const channels = [
  {
    label: "Почта",
    value: site.contacts.email,
    href: `mailto:${site.contacts.email}`,
    hint: "Для партнёрств и вопросов",
  },
  {
    label: "Instagram",
    value: "@impactlab.kz",
    href: site.contacts.instagram,
    hint: "Новости и закулисье",
  },
  {
    label: "Telegram",
    value: "@impactlab_kz",
    href: site.contacts.telegram,
    hint: "Комьюнити и анонсы",
  },
];

export default function ContactsPage() {
  return (
    <PageShell
      eyebrow="Контакты"
      title={
        <>
          Давайте <span className="text-gradient">на связи</span>
        </>
      }
      description="Хотите вступить в команду, предложить идею или стать партнёром? Выберите удобный канал — мы отвечаем быстро."
    >
      <div className="mx-auto max-w-4xl">
        <div className="grid gap-4 sm:grid-cols-3">
          {channels.map((channel, i) => (
            <Reveal key={channel.label} delay={i * 0.08}>
              <a
                href={channel.href}
                target={channel.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group glass flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40"
              >
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-faint">
                  {channel.label}
                </span>
                <span className="mt-3 text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-cyan">
                  {channel.value}
                </span>
                <span className="mt-auto pt-4 text-sm text-muted">
                  {channel.hint}
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="glass glow-ring mt-10 flex flex-col items-center gap-5 rounded-3xl p-10 text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Готовы присоединиться?
            </h2>
            <p className="max-w-md text-pretty text-muted">
              Заполните короткую заявку — мы свяжемся с вами и расскажем о
              следующих шагах.
            </p>
            <Button href={site.applyUrl} external size="lg">
              Подать заявку
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Button>
          </div>
        </Reveal>
      </div>
    </PageShell>
  );
}
