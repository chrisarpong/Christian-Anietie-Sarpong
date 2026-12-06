# Christian Sarpong Portfolio

Personal portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion. Deployed on Vercel.

## Local setup

Requirements: Node.js 20.9 or newer and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The contact form can be developed without Resend configured; submitting it will return a configuration error until `RESEND_API_KEY` is set.

### Environment variables

| Variable | Required | Purpose |
|---|---:|---|
| `RESEND_API_KEY` | For contact delivery | Server-side Resend API key. Keep it private; do not add a `NEXT_PUBLIC_` prefix. |
| `CONTACT_TO_EMAIL` | No | Contact form destination. Defaults to the email in `src/data/profile.ts`. |
| `CONTACT_FROM_EMAIL` | No | Sender override. For production, use a sender address on a domain verified in Resend. If unset, the app uses Resend's onboarding sender. |
| `NEXT_PUBLIC_SITE_URL` | No | Public origin for canonical metadata, `sitemap.xml`, and `robots.txt`. Set this to the production origin (for example, `https://your-domain.example`). On Vercel, the app falls back to Vercel's project URL variables. |

Set local values in `.env.local`, which is ignored by Git. In Vercel, add production values under **Project Settings → Environment Variables**. Add separate Preview values only if preview deployments need live contact delivery. Vercel applies environment changes to new deployments, not existing ones. See [Vercel environment variables](https://vercel.com/docs/environment-variables).

For production email, create a Resend API key with sending access, verify a sending domain, and set `CONTACT_FROM_EMAIL` to an address on that domain. See [Resend API key permissions](https://resend.com/changelog/new-api-key-permissions) and [Resend's Next.js integration](https://resend.com/nextjs).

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

The local project is initialized on the `main` branch with a first commit. To publish it:

1. Create a new, empty repository on GitHub. Do not initialize it with a README, license, or `.gitignore` because those files are already in this repository. Copy the repository's HTTPS or SSH URL. See [GitHub's guide for adding local code](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github).
2. From this project directory, add that URL and push the existing commit:

   ```bash
   git remote add origin <GITHUB_REPOSITORY_URL>
   git push -u origin main
   ```

3. Verify with `git remote -v` and confirm the `main` branch appears on GitHub.

## Connect the existing Vercel project

Connecting a Git repository enables automatic deployments. **Connecting the repository or pushing a commit to the configured production branch can start a deployment.** These are instructions only; no GitHub push or Vercel change is performed from this repository setup.

1. In the Vercel dashboard, open the existing portfolio project and go to **Settings → Environment Variables**. Add `RESEND_API_KEY` for Production. Add `CONTACT_FROM_EMAIL` after the sending domain is verified in Resend. Set `CONTACT_TO_EMAIL` only if the default profile email should not receive submissions. Set `NEXT_PUBLIC_SITE_URL` to the existing public domain. Save the values without putting secrets in Git.
2. Open **Settings → Git** for that same Vercel project. Disconnect its old Git repository if one is connected, then connect the new GitHub repository. Vercel documents changing a project's repository from the Git section in Project Settings: [Deploying GitHub projects with Vercel](https://vercel.com/docs/git/vercel-for-github).
3. Confirm the Root Directory is this repository's root, the framework is detected as Next.js, and the Production Branch is `main`. The default build command is `npm run build`.
4. Open **Settings → Domains** and confirm the existing domain is still assigned to this same project. Domains are attached to the Vercel project; keep the current domain and DNS assignment in place while changing the Git connection. The domain will serve the latest production deployment: [Vercel domain assignment](https://vercel.com/docs/domains/working-with-domains).
5. Review the pending commit and environment settings before allowing the first production deployment. A push to `main` or an automatic build after changing the Git connection may deploy the new code to the existing domain. Stop here until the production change is approved.
6. After approval and deployment, verify the deployment's commit and check the site, `/cv`, `/sitemap.xml`, `/robots.txt`, and contact form delivery.

Vercel creates production deployments from the configured Production Branch and preview deployments from other branches. See [Vercel's Git deployment workflow](https://vercel.com/docs/git).
