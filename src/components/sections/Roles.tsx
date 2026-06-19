import { roles, site } from "@/lib/site";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Roles() {
  return (
    <section className="relative py-24 sm:py-32">
      {/* soft section glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(59,130,246,0.12),transparent)] blur-2xl"
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Открыт набор"
          title={
            <>
              Роли, в которые мы{" "}
              <span className="text-gradient">ищем людей</span>
            </>
          }
          description="Неважно, кто ты — будущий врач, дизайнер или организатор. У нас есть место, где твои сильные стороны раскроются."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role, i) => (
            <Reveal key={role.title} delay={(i % 3) * 0.06}>
              <article className="group glass relative flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40">
                <div className="flex items-start justify-between">
                  <h3 className="max-w-[14rem] text-base font-semibold leading-snug tracking-tight text-ink">
                    {role.title}
                  </h3>
                  <span className="font-mono text-xs text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-cyan/80">
                  {role.en}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {role.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
            <p className="text-sm text-muted">
              Не нашли свою роль? Мы всё равно хотим познакомиться.
            </p>
            <Button href={site.applyUrl} external variant="secondary" size="md">
              Откликнуться
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
