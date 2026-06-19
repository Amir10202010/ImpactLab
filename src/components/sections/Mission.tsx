import { Reveal } from "../ui/Reveal";

const stats = [
  { value: "3", label: "школы-основателя" },
  { value: "1", label: "общая миссия" },
  { value: "∞", label: "амбиций" },
];

export function Mission() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-cyan">
            О проекте
          </span>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-6 text-balance text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl md:text-4xl">
            ImpactLab — это{" "}
            <span className="text-gradient">молодёжная инициатива</span> учеников
            NIS, BIL и РФМШ. Мы создаём пространство, где подростки решают
            реальные задачи здравоохранения — и доказывают, что возраст не помеха
            настоящему импакту.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            Мы организуем медицинские хакатоны, образовательные мероприятия и
            вебинары — и собираем вокруг них сообщество людей, которые хотят
            менять медицину в Казахстане уже сейчас, а не «когда-нибудь потом».
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mx-auto mt-14 grid max-w-xl grid-cols-3 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass rounded-2xl px-3 py-6 text-center"
              >
                <div className="text-gradient text-4xl font-semibold tracking-tight sm:text-5xl">
                  {s.value}
                </div>
                <div className="mt-2 text-xs text-muted sm:text-sm">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
