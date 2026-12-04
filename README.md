# Adil Khan · Engineering Portfolio

A Next.js App Router portfolio covering product engineering, system architecture and applied AI.

## Local development

Use Node.js 22 LTS or 24 LTS and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The project uses Geist fonts bundled with the application and requires no database, API key or external runtime service.

## Architecture and content

- `src/app` contains the App Router pages, metadata routes and route boundaries. Home and case study content render on the server. Filters, theme controls, diagrams, and lab simulations use client components.
- `src/config/profile.ts` holds identity, contact details, metrics and career history. Check the employment dates against the résumé, then set each verified entry’s `datesReviewed` flag. Expertise and stack content are in `src/config/technologies.ts`.
- `src/content/projects.ts` is the registry for the work grid and `/work/[slug]`. Add a unique slug, category, filter tags, contribution, technologies and sourced sections. Add an impact statement or simplified diagram only when there is enough source information. Draft fields under `unpublished` are intentionally excluded from rendered case studies.
- `src/content/articles.ts` supports repository-authored MDX. Add a unique slug, title, description, ISO publication date and MDX body. Set `reviewed: true` after editorial review. The article routes and navigation become available when there is reviewed content. Treat MDX as trusted source code.
- `src/features/lab` contains deterministic, bounded simulations and their UI. State is in memory in the visitor’s browser. A real distributed limiter or idempotent write requires atomic shared coordination. Contact uses an email link, so this project has no public submissions or simulation APIs.

## Environment variables

- `SITE_URL` is the absolute origin used for canonical URLs, the sitemap and social metadata. Use the public HTTPS origin in production.
- `RESUME_PATH` enables downloads. Put an approved PDF at `public/resume/adil-khan.pdf` and set the value to `/resume/adil-khan.pdf`. Omit the variable while the PDF is unavailable.

Rebuild after changing environment values or content.

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

## Vercel deployment

Import the repository as a Next.js project and select a supported Node.js LTS runtime. Set the production environment variables in Vercel and deploy using the default build command. After assigning a custom domain, verify that `SITE_URL` matches it and redeploy.

## Project showcase

Homepage cards open a dialog at a shareable URL such as `/?project=<slug>&ref=portfolio#work`. The full case study remains available at `/work/<slug>`. Add accent colors and preview configurations in `src/features/showcase/config.ts`. Use labeled conceptual flows for architecture summaries, synthetic data for independent demos, and captions and a transcript for any video.
