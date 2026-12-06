# Christian Sarpong Portfolio

Personal portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion. Deployed on Vercel.

## Local setup

Requirements: Node.js 20.9 or newer and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Contact submissions require both Resend and Upstash Redis credentials. Without the rate-limit service configured, the endpoint fails closed and does not send messages.

### Environment variables

| Variable                   |             Required | Purpose                                                                                                                                                                                                                 |
| -------------------------- | -------------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`           | For contact delivery | Server-side Resend API key. Keep it private; do not add a `NEXT_PUBLIC_` prefix.                                                                                                                                        |
| `UPSTASH_REDIS_REST_URL`   | For contact delivery | Upstash Redis REST URL used by the distributed contact form rate limiter.                                                                                                                                               |
| `UPSTASH_REDIS_REST_TOKEN` | For contact delivery | Private Upstash Redis REST token.                                                                                                                                                                                       |
| `CONTACT_TO_EMAIL`         |                   No | Contact form destination. Defaults to the email in `src/data/profile.ts`.                                                                                                                                               |
| `CONTACT_FROM_EMAIL`       |                   No | Sender override. For production, use a sender address on a domain verified in Resend. If unset, the app uses Resend's onboarding sender.                                                                                |
| `NEXT_PUBLIC_SITE_URL`     |                   No | Public origin for canonical metadata, `sitemap.xml`, and `robots.txt`. Set this to the production origin (for example, `https://your-domain.example`). On Vercel, the app falls back to Vercel's project URL variables. |

Set local values in `.env.local`, which is ignored by Git. In Vercel, add production values under **Project Settings → Environment Variables**. Add separate Preview values only if preview deployments need live contact delivery. Vercel applies environment changes to new deployments, not existing ones. See [Vercel environment variables](https://vercel.com/docs/environment-variables).

For production email, create a Resend API key with sending access, verify a sending domain, and set `CONTACT_FROM_EMAIL` to an address on that domain. See [Resend API key permissions](https://resend.com/changelog/new-api-key-permissions) and [Resend's Next.js integration](https://resend.com/nextjs).

The contact endpoint allows five submissions per IP in a sliding ten-minute window. It uses Upstash Redis so the limit is shared across serverless instances. Configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` locally and in Vercel; when they are missing or Redis is unavailable, contact submissions return `503` instead of bypassing the limit.

## Project structure

- `src/app/` contains App Router pages and handlers, including the projects archive, statically generated project case studies, contact endpoint, sitemap, robots rules, and `/cv` PDF download.
- `src/components/` contains the layout, home, motion, and project UI components.
- `src/data/` is the typed content layer for profile, experience, skills, design system, and project case studies.
- `src/lib/` contains shared metadata, site URL, motion, and contact validation helpers.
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

The existing Vercel project `christian-anietie-sarpong` is connected to the GitHub repository above. Its current project domain is [christian-anietie-sarpong.vercel.app](https://christian-anietie-sarpong.vercel.app). Vercel deploys commits pushed to the `main` production branch.

1. Set `RESEND_API_KEY` under **Project Settings → Environment Variables** for Production. It is currently unset, so the site can deploy but contact email delivery will not work until a valid key is added. Add `CONTACT_FROM_EMAIL` after the sending domain is verified in Resend. Set `CONTACT_TO_EMAIL` only if the default profile email should not receive submissions. `NEXT_PUBLIC_SITE_URL` can be set to the existing project domain.
2. The Git connection is set to `chrisarpong/Christian-Anietie-Sarpong`; the Production Branch is `main`. The project uses the repository root and the standard Next.js build command, `npm run build`.
3. The existing Vercel domain remains assigned to this project. Domains are attached to the Vercel project, so the same address serves the latest production deployment: [Vercel domain assignment](https://vercel.com/docs/domains/working-with-domains).
4. After a deployment, verify its commit and check the site, `/cv`, `/sitemap.xml`, `/robots.txt`, and contact form delivery after configuring Resend.

Vercel creates production deployments from the configured Production Branch and preview deployments from other branches. See [Vercel's Git deployment workflow](https://vercel.com/docs/git).
