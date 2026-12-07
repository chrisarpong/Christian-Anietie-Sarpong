# Christian Sarpong Portfolio

Personal portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion. Deployed on Vercel.

## Local setup

Requirements: Node.js 20.9 or newer and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The enquiry form validates in the browser and prepares a message for WhatsApp; visitors review it and send it from their own WhatsApp account. No contact API or email service is used.

### Environment variables

| Variable               | Required | Purpose                                                                                                                                                                                                                 |
| ---------------------- | -------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` |       No | Public origin for canonical metadata, `sitemap.xml`, and `robots.txt`. Set this to the production origin (for example, `https://your-domain.example`). On Vercel, the app falls back to Vercel's project URL variables. |

Set the optional site origin in `.env.local`, which is ignored by Git. The WhatsApp form does not require server credentials or Vercel environment variables.

## Project structure

- `src/app/` contains App Router pages and handlers, including the projects archive, statically generated project case studies, sitemap, robots rules, and `/cv` PDF download.
- `src/components/` contains the layout, home, motion, and project UI components.
- `src/data/` is the typed content layer for profile, experience, skills, design system, and project case studies.
- `src/lib/` contains shared metadata, site URL, motion, and client-side contact validation helpers.
- `public/cv.pdf` is the public, redacted CV served as a download at `/cv`.

Project pages are built from `src/data/projects.ts`; add a project there to include it in the archive, static case-study routes, sitemap, and project metadata. Generated social images use Next.js `ImageResponse` from `next/og`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## GitHub setup

This project is published on the `main` branch at [chrisarpong/Christian-Anietie-Sarpong](https://github.com/chrisarpong/Christian-Anietie-Sarpong). The local `origin` remote tracks that repository.

## Connect the existing Vercel project

The existing Vercel project `christian-anietie-sarpong` is connected to the GitHub repository above. Its active public project domain is [christiananietiesarpong.vercel.app](https://christiananietiesarpong.vercel.app). Vercel deploys commits pushed to the `main` production branch.

1. No email or rate-limit secrets are needed for the contact form. Set `NEXT_PUBLIC_SITE_URL` only if the canonical origin should be pinned to the active project domain.
2. The Git connection is set to `chrisarpong/Christian-Anietie-Sarpong`; the Production Branch is `main`. The project uses the repository root and the standard Next.js build command, `npm run build`.
3. The existing Vercel domain remains assigned to this project. Domains are attached to the Vercel project, so the same address serves the latest production deployment: [Vercel domain assignment](https://vercel.com/docs/domains/working-with-domains).
4. After a deployment, verify its commit and check the site, `/cv`, `/sitemap.xml`, `/robots.txt`, and that the contact form creates a WhatsApp message draft. The visitor must press Send inside WhatsApp for delivery.

Vercel creates production deployments from the configured Production Branch and preview deployments from other branches. See [Vercel's Git deployment workflow](https://vercel.com/docs/git).
