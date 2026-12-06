# AGENTS.md

Project guidelines and engineering standards for this personal portfolio website.

## Tech Stack

- **Framework:** Next.js (App Router)
- **UI:** React + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Deployment:** Vercel

## Architecture & Content Rules

- **Typed Data Layer:** All site content lives in typed data files under `/src/data`:
  - `src/data/profile.ts`
  - `src/data/projects.ts`
  - `src/data/experience.ts`
  - `src/data/skills.ts`
- **No Hardcoded Copy:** Components must consume content from `/src/data` (or shared site configuration) and never hardcode portfolio copy.
- **Accuracy First:** Never invent facts, metrics, dates, or links. When information is missing or pending, use a clearly marked `TODO` placeholder.
- **Privacy:** Never publish phone numbers or referee details anywhere on the site (including data files, metadata, comments, or components).

## Quality, Accessibility & Performance

- **Accessibility:** Use semantic HTML landmarks (`header`, `nav`, `main`, `footer`), maintain strong color contrast, support full keyboard navigation and visible focus states, and respect `prefers-reduced-motion`.
- **Responsive Design:** Build mobile-first layouts that scale cleanly to tablet and desktop viewports.
- **Performance:** Target Lighthouse 95+ across Performance, Accessibility, Best Practices, and SEO.
- **Component Design:** Keep components small, focused, and reusable.
- **Dependencies:** Keep `package.json` lean—do not install or retain unused dependencies.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
