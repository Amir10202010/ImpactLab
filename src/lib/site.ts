/**
 * Central configuration for the ImpactLab landing site.
 *
 * Everything an organizer might want to change without touching components
 * lives here: the hackathon date powering the countdown, the application
 * form link, navigation, and the content of the data-driven sections.
 */

export const site = {
  name: "ImpactLab",
  /** Short, strong slogan about medical innovation in Kazakhstan. */
  tagline: "Медицинские инновации, рождённые в Казахстане",
  description:
    "ImpactLab — молодёжная инициатива учеников NIS, BIL и РФМШ. Мы строим хакатоны, вебинары и проекты в сфере здравоохранения, которые меняют то, как Казахстан думает о медицине.",
  /**
   * Target moment for the first hackathon countdown.
   * ISO 8601 with the Almaty offset (+05:00). Change this one line to retarget
   * the timer.
   */
  hackathonDate: "2026-07-01T10:00:00+05:00",
  /** Human-readable label shown beside the countdown (kept in sync manually). */
  hackathonLabel: "1 июля 2026",
  hackathonLocation: "Алматы, Казахстан",
  /** Placeholder Google Form — replace with the real application link. */
  applyUrl: "https://forms.gle/your-google-form-placeholder",
  contacts: {
    email: "hello@impactlab.kz",
    instagram: "https://instagram.com/impactlab.kz",
    telegram: "https://t.me/impactlab_kz",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Главная" },
  { href: "/events", label: "Ивенты" },
  { href: "/sponsors", label: "Партнёры" },
  { href: "/contacts", label: "Контакты" },
] as const;

/** "Чем мы занимаемся" — the four pillars. */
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

/** "Роли, которые мы набираем". */
export const roles = [
  {
    title: "Организаторы мероприятий",
    en: "Event Organizers",
    description: "Превращаете замысел в безупречный ивент — от тайминга до атмосферы.",
  },
  {
    title: "Project Managers",
    en: "Project Managers",
    description: "Держите команды, дедлайны и цели в одном фокусе.",
  },
  {
    title: "Медицинские координаторы",
    en: "Medical Coordinators",
    description: "Связь с врачами и экспертами, медицинская достоверность задач.",
  },
  {
    title: "SMM",
    en: "Social Media",
    description: "Голос ImpactLab в соцсетях — контент, охваты, комьюнити.",
  },
  {
    title: "Дизайнеры",
    en: "Designers",
    description: "Айдентика, постеры, презентации и продуктовые интерфейсы.",
  },
  {
    title: "Копирайтеры",
    en: "Copywriters",
    description: "Тексты, которые объясняют сложное просто и заряжают действовать.",
  },
  {
    title: "Партнёр-менеджеры",
    en: "Partnerships",
    description: "Работа со спонсорами, вузами и медицинскими организациями.",
  },
  {
    title: "Технические специалисты",
    en: "Tech Specialists",
    description: "Сайт, инфраструктура хакатонов и инструменты для участников.",
  },
  {
    title: "HR / Community Managers",
    en: "HR & Community",
    description: "Подбор, онбординг и забота о людях внутри команды.",
  },
] as const;

/** "Почему стоит присоединиться". */
export const reasons = [
  {
    title: "Реальный опыт",
    description:
      "Вы не учитесь «понарошку» — вы запускаете настоящие мероприятия с реальной аудиторией и последствиями.",
    stat: "100%",
    statLabel: "практики",
  },
  {
    title: "Связи и нетворк",
    description:
      "Врачи, основатели, менторы и сильная команда сверстников — круг, который остаётся с вами на годы.",
    stat: "50+",
    statLabel: "контактов",
  },
  {
    title: "Проекты в портфолио",
    description:
      "Каждый ивент — это кейс, который усиливает заявку в университет и резюме.",
    stat: "∞",
    statLabel: "возможностей",
  },
  {
    title: "Личный рост",
    description:
      "Лидерство, ответственность и навыки, которые невозможно получить за партой.",
    stat: "10×",
    statLabel: "скорость",
  },
] as const;
