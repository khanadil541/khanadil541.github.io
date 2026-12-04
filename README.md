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

- `src/app` contains the App Router pages, metadata routes and route boundaries. Home and case study content render at build time. Filters, theme controls, diagrams, and lab simulations use client components.
- `src/config/profile.ts` holds identity, contact details, metrics and career history. Check the employment dates against the résumé, then set each verified entry’s `datesReviewed` flag. Expertise and stack content are in `src/config/technologies.ts`.
- `src/content/projects.ts` is the registry for the work grid and `/work/[slug]`. Add a unique slug, category, filter tags, contribution, technologies and sourced sections. Add an impact statement or simplified diagram only when there is enough source information. Draft fields under `unpublished` are intentionally excluded from rendered case studies.
- `src/content/articles.ts` supports repository-authored MDX. Add a unique slug, title, description, ISO publication date and MDX body. Set `reviewed: true` after editorial review. The article routes and navigation become available when there is reviewed content. Treat MDX as trusted source code.
- `src/features/lab` contains deterministic, bounded simulations and their UI. State is in memory in the visitor’s browser. A real distributed limiter or idempotent write requires atomic shared coordination. Contact uses an email link, so this project has no public submissions or simulation APIs.

## Environment variables

- `SITE_URL` is the full public site URL used for metadata and the build’s base path. Include the repository subdirectory when applicable.
- `RESUME_PATH` enables downloads. Put an approved PDF at `public/resume/adil-khan.pdf` and set the value to `/resume/adil-khan.pdf`. Omit the variable while the PDF is unavailable.

Rebuild after changing environment values or content.

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm run build
python3 -m http.server 4173 --directory out
```

## GitHub Pages deployment

1. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the source under **Build and deployment**.
2. Commit and push the project to `main`. [The Pages workflow](.github/workflows/pages.yml) uses Node.js 24, builds the static site into `out/`, and deploys that artifact to the `github-pages` environment.
3. Open the workflow run under **Actions** to find the deployed URL. Each subsequent push to `main` triggers another deployment.

GitHub supplies `SITE_URL` during deployment. This supports both an account site such as `https://khanadil541.github.io/` and a project site under a repository subdirectory. To enable résumé downloads on Pages, add the PDF and set the optional `RESUME_PATH` repository variable under **Settings → Secrets and variables → Actions → Variables**.

The preview command above serves a root export at http://localhost:4173. To preview a subdirectory export, mount `out/` at the same URL prefix used at build time.

## Project showcase

Homepage cards open a dialog at a shareable URL such as `/?project=<slug>&ref=portfolio#work`. The full case study remains available at `/work/<slug>`. Add accent colors and preview configurations in `src/features/showcase/config.ts`. Use labeled conceptual flows for architecture summaries, synthetic data for independent demos, and captions and a transcript for any video.
