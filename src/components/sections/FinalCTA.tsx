import { site } from "@/lib/site";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

export function FinalCTA() {
  return (
    <section className="relative px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <div className="glow-ring relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-16 text-center sm:px-12 sm:py-24">
          {/* gradient backdrop */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="animate-aurora absolute left-1/2 top-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(125,211,252,0.22),transparent),radial-gradient(closest-side,rgba(59,130,246,0.22),transparent)] blur-2xl" />
            <div className="bg-grid absolute inset-0 opacity-40" />
            <div className="noise absolute inset-0" />
          </div>

          <h2 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Готов участвовать в{" "}
            <span className="text-gradient">ImpactLab Hackathon?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            Команда и идея не обязательны — главное желание создавать,
            учиться и действовать. Регистрация займёт пару минут.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={site.applyUrl} external size="lg">
              Зарегистрироваться
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Button>
            <Button href="/contacts" variant="secondary" size="lg">
              Связаться с нами
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
