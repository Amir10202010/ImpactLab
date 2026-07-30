<div align="center">

# ImpactLab

**Медицинские инновации, рождённые в Казахстане**

The website for ImpactLab — a youth initiative running healthcare hackathons,
webinars and trainings for students in Astana, Kazakhstan.

[**impact-lab-blue.vercel.app**](https://impact-lab-blue.vercel.app) · [Instagram](https://www.instagram.com/impact1ab)

![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4?logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-12-f5c211)

</div>

## About

ImpactLab is organised by students of NIS, BIL and RFMSh, and brings together pupils,
university students, developers, doctors and researchers to build things that actually
matter for healthcare.

This repository is the public face of that: a marketing site with a live countdown to the
registration deadline, an events page, a partners page and contacts. The content is in
Russian — the language of the audience.

## What's on the site

- **Hero + mission** — what ImpactLab is and why it exists
- **Countdown** — a live timer to the registration deadline, driven by a single ISO date
- **What we do** — the pillars: hackathons, webinars, trainings, community
- **Why join** and a **timeline** of how a hackathon weekend actually runs
- **Events**, **Partners** and **Contacts** pages, with a WhatsApp deep link and a Google
  Form registration CTA

## Editing content without touching components

Everything an organiser is likely to change lives in one file — [`src/lib/site.ts`](src/lib/site.ts):

```ts
export const site = {
  hackathonDate: "2026-08-05T23:59:00+05:00", // retargets the countdown
  hackathonLabel: "Регистрация до 5 августа 2026",
  hackathonLocation: "Астана, Казахстан",
  applyUrl: "https://forms.gle/…",             // the registration form
  contacts: { whatsapp: "…", instagram: "…" },
}
```

The section content — pillars, timeline steps, reasons to join — is exported from the same
module as plain arrays, so adding a card means adding an object, not editing JSX.

## Tech

Next.js 16 App Router with React 19 and TypeScript. Tailwind CSS 4 for styling, Motion for
scroll reveals (`src/components/ui/Reveal.tsx` wraps the pattern so sections stay clean),
`@vercel/analytics` for traffic. No database and no backend — the site is fully static and
deploys to Vercel on push.

```
src/app/                  routes: /, /events, /sponsors, /contacts
src/components/sections/  Hero, Mission, WhatWeDo, WhyJoin, Timeline, Countdown, FinalCTA
src/components/layout/    Navbar, Footer, Logo, PageShell
src/components/ui/        Button, Badge, Icon, Reveal, SectionHeading
src/lib/site.ts           all site content and configuration
```

## Running locally

```bash
npm install
npm run dev     # http://localhost:3000
```

```bash
npm run build   # production build
npm run lint    # eslint
```

---

Built by [Amirkhan Sagyndyk](https://github.com/Amir10202010) for the ImpactLab organising team.
