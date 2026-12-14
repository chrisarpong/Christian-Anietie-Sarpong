# AGENTS.md

Project guidelines and engineering standards for this personal portfolio website.

## Tech Stack

- **Framework:** Next.js (App Router)
- **UI:** React + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Deployment:** Vercel

## Architecture & Content Rules

- **Typed Data Layer:** Portfolio facts and copy live in typed data files under `/src/data`:
  - `src/data/profile.ts`
  - `src/data/projects.ts`
  - `src/data/experience.ts`
  - `src/data/skills.ts`
- **No Hardcoded Portfolio Copy:** Components must consume content about Christian, his experience, skills, projects, metrics, and biography from `/src/data` (or shared site configuration). Generic interface labels and interaction text may remain in components.
- **Privacy:** Never publish phone numbers or referee details anywhere on the site (including data files, metadata, comments, or components).

## Quality, Accessibility & Performance

- **Accessibility:** Use semantic HTML landmarks (`header`, `nav`, `main`, `footer`), maintain strong color contrast, support full keyboard navigation and visible focus states, and respect `prefers-reduced-motion`.
- **Responsive Design:** Build mobile-first layouts that scale cleanly to tablet and desktop viewports.
- **Performance:** Target Lighthouse 95+ across Performance, Accessibility, Best Practices, and SEO.
- **Component Design:** Keep components small, focused, and reusable.
- **Dependencies:** Keep `package.json` lean—do not install or retain unused dependencies.

## Accuracy & Truthfulness

- Never invent facts, metrics, dates, links, decisions or trade-offs. Every claim must come from the CV, from something Christian supplied, or from a live URL he gave.
- Generic reasoning ("this adds processing steps") is NOT a decision or trade-off. Only include a trade-off Christian has stated. Otherwise omit the section.
- Missing information goes in code comments or the final report, never in rendered UI. No visitor-facing "TODO", "Screenshot needed", "Image file to add", or file paths. If a field is empty, hide the element.
- A test must fail the build if "TODO" or "needed" placeholder text appears in rendered project data.

## Confidential Work & Images

- Real screenshots only for projects with a public URL, captured from the live site.
- Confidential client projects (FactoPay, PledgePay, Gabby admin dashboard) use illustrative visuals only, built as React/SVG with obviously fake sample data. Never show real client data, names, amounts or logos.
- Every illustrative visual must carry the visible label "Illustrative visual · Client work is confidential" and say so in the alt text.
- Never generate fake product screenshots with external image tools.
- Christian's own projects (e.g. the fraud-detection project) use real captures on synthetic data, not concept art.

## Working Agreement

- One agent edits the repo at a time. Run `git status` first and report any uncommitted changes you did not make.
- Never commit, push, merge or deploy without Christian's explicit approval. Use a preview branch, never main.
- Before reporting done: run lint, typecheck, test and build, and list anything you could not verify.
- Never submit the contact form or send real email in tests.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
