/**
 * Central configuration for the ImpactLab hackathon site.
 *
 * Everything an organizer might want to change without touching components
 * lives here: the registration deadline powering the countdown, the
 * registration form link, navigation, and the content of the data-driven
 * sections.
 */

export const site = {
  name: "ImpactLab",
  /** Short, strong slogan about medical innovation in Kazakhstan. */
  tagline: "Медицинские инновации, рождённые в Казахстане",
  description:
    "ImpactLab Hackathon — медицинский хакатон от молодёжной инициативы учеников NIS, BIL и РФМШ. Собери команду, реши реальную проблему здравоохранения и презентуй проект перед жюри.",
  /**
   * Target moment for the registration-deadline countdown.
   * ISO 8601 with the Almaty offset (+05:00). Change this one line to
   * retarget the timer.
   */
  hackathonDate: "2026-08-05T23:59:00+05:00",
  /** Human-readable label shown beside the countdown (kept in sync manually). */
  hackathonLabel: "Регистрация до 5 августа 2026",
  hackathonLocation: "Астана, Казахстан",
  /** Google Form participants fill out to register. */
  applyUrl: "https://forms.gle/hFkH2FtCKsUssZwj8",
  contacts: {
    /** Placeholder — swap for the real WhatsApp number when it's ready. */
    whatsapp: "+7 777 777 77 77",
    instagram: "https://www.instagram.com/impact1ab",
  },
} as const;

/** wa.me deep link built from the configured WhatsApp number. */
export const whatsappUrl = `https://wa.me/${site.contacts.whatsapp.replace(/[^\d]/g, "")}`;

export const navLinks = [
  { href: "/", label: "Главная" },
  { href: "/events", label: "Ивенты" },
  { href: "/sponsors", label: "Партнёры" },
  { href: "/contacts", label: "Контакты" },
] as const;

/** "Чем мы занимаемся" — the four pillars of the organizing team. */
export const pillars = [
  {
    title: "Хакатоны",
    en: "Hackathons",
    description:
      "Медицинские хакатоны, где школьники и студенты за выходные превращают идеи в работающие прототипы под менторством специалистов.",
    icon: "code",
  },
  {
    title: "Вебинары",
    en: "Webinars",
    description:
      "Онлайн-сессии с врачами, исследователями и основателями стартапов — про здравоохранение, биотех и карьеру в медицине.",
    icon: "play",
  },
  {
    title: "Тренинги",
    en: "Trainings",
    description:
      "Практические воркшопы по дизайну, продукту, питчингу и работе в команде — навыки, которые остаются с вами надолго.",
    icon: "spark",
  },
  {
    title: "Комьюнити",
    en: "Community",
    description:
      "Сообщество амбициозных людей со всей страны: единомышленники, наставники и будущие со-основатели в одном чате.",
    icon: "users",
  },
] as const;

/** "Как проходит хакатон" — the three stages participants go through. */
export const timeline = [
  {
    title: "Регистрация",
    en: "Registration",
    dateRange: "13.07 (10:00) – 05.08 (23:59)",
    start: "2026-07-13T10:00:00+05:00",
    end: "2026-08-05T23:59:00+05:00",
    description:
      "Заполни форму — команда не обязательна, идея тоже. Главное — желание создавать и действовать.",
  },
  {
    title: "Онлайн-тур",
    en: "Online round",
    dateRange: "09.08 – 11.08",
    start: "2026-08-09T00:00:00+05:00",
    end: "2026-08-11T23:59:00+05:00",
    description:
      "Формируем команды, придумываем идею и разрабатываем решение под менторством специалистов.",
  },
  {
    title: "Оффлайн-тур",
    en: "Offline round",
    dateRange: "25.08",
    start: "2026-08-25T09:00:00+05:00",
    end: "2026-08-25T23:59:00+05:00",
    description:
      "Финальный день в Астане: дорабатываем прототип и защищаем проект перед жюри.",
  },
] as const;

/** "Почему стоит участвовать". */
export const reasons = [
  {
    title: "Реальный опыт",
    description:
      "Ты не учишься «понарошку» — ты решаешь настоящую проблему здравоохранения и защищаешь рабочий прототип.",
    stat: "100%",
    statLabel: "практики",
  },
  {
    title: "Связи и нетворк",
    description:
      "Врачи, менторы, жюри и сильная команда сверстников — круг, который остаётся с вами на годы.",
    stat: "50+",
    statLabel: "контактов",
  },
  {
    title: "Проекты в портфолио",
    description:
      "Хакатон — это кейс, который усиливает заявку в университет и резюме.",
    stat: "∞",
    statLabel: "возможностей",
  },
  {
    title: "Призы и сертификаты",
    description:
      "Каждый участник получает сертификат, а лучшие команды — призы от организаторов и партнёров.",
    stat: "🏆",
    statLabel: "для лучших",
  },
] as const;
