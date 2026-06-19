import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface/30">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Молодёжная инициатива в сфере здравоохранения. Хакатоны, вебинары
              и проекты, рождённые в Казахстане.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-faint">
                Навигация
              </h3>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-faint">
                Контакты
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={`mailto:${site.contacts.email}`}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {site.contacts.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.contacts.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={site.contacts.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    Telegram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-faint sm:flex-row">
          <p>© {new Date().getFullYear()} ImpactLab. Все права защищены.</p>
          <p>Сделано командой в Казахстане</p>
        </div>
      </div>
    </footer>
  );
}
