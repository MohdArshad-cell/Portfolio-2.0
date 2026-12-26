# Arshad_OS · Mohd Arshad

Software Engineer | Backend & AI Systems · HireEase · Lucknow, India

This Next.js portfolio covers distributed systems, applied AI and web development. It includes project architecture pages, Markdown engineering articles and an optional Gemini assistant.

## Local development

Install dependencies with `npm ci`, then run `npm run dev` and open [localhost](http://localhost:3000).
For AI answers, set `GEMINI_API_KEY` in an untracked `.env.local`. Local commands such as `projects Kafka`, `resume`, `contact` and `blog` work without a key.
Use `SITE_URL` to override the production origin for metadata and sitemap generation.

## Content

- [Public profile](data/profile.ts) contains experience, education, research and credentials.
- [Project records](data/projects.ts) control publication, order and detail page availability. Give each project a unique ID and rank. Leave metrics empty until a reproducible report is available.
- [Assistant context](data/technical-context.ts) selects approved fields. Keep private information outside the repository.
- [Articles](content/logs) use Markdown with title, date, description, tags and an optional project ID.

## Contact

[GitHub](https://github.com/MohdArshad-cell) · [LinkedIn](https://www.linkedin.com/in/mohd-arshad-156227314) · [Résumé](public/asset/ARSHAD.pdf)

## Publishing content

This site uses Next.js App Router, React, TypeScript, Tailwind CSS and Mermaid. Public pages render on the server. Diagrams and the optional assistant load on demand.

1. Add a record in `data/projects.ts` with a unique slug and rank. Keep a project unpublished while drafting.
2. Add the case study in `data/studies.ts`, including decisions, an illustrative example, limitations and source links. Set `caseStudyReady` when the page is ready. Until then the card links to GitHub.
3. For an article, add a Markdown file in `content/logs` with an ISO date, title, description, tags and the matching `projectId`. The filename supplies the slug.

Run `npm run lint` and `npm run build` before publishing. Keep sample data separate from measured results.

## Comparing role requirements

Open `/compare` from the introduction, the command palette or the assistant’s `compare` command. Paste up to 6,000 characters and 50 distinct requirements. Processing starts when the visitor selects Compare. The browser checks the vocabulary in `lib/compare.ts` against public case studies and role descriptions. It keeps input in page memory and sends no comparison text to Gemini, analytics or the application server. Clear removes the draft and results.

The three groups describe available evidence. Review the linked sources for seniority, duration and unrecognized requirements. The tool does not predict hiring outcomes.

## Optional aggregate counters

Counters are off by default. Before enabling them, review host access logs, data retention and the Redis provider. To enable the visitor opt-in control, configure the following server variables at build and runtime, then rebuild.

- Set `PORTFOLIO_METRICS` to `enabled`.
- Set `PORTFOLIO_REDIS_REST_URL` to an HTTPS Redis REST endpoint accepting a JSON command array.
- Set `PORTFOLIO_REDIS_REST_TOKEN` to a server-only bearer token with permission to increment fields on `portfolio:*` hashes.

The checkbox below the page content starts unchecked. Consent lasts until the visitor disables it or reloads. Do Not Track and Global Privacy Control suppress counts. Each event sends one allowed name to `/api/metrics` without cookies, referrer or request body. The server increments a UTC monthly hash. The application stores no visitor IDs, IP addresses, URLs, messages or job descriptions in these counters. Normal hosting infrastructure can independently receive connection metadata.

Read the month in your Redis console with `HGETALL portfolio:2026-12`, substituting the desired month. Fields are `study.<project-id>`, `demo.<project-id>` and `resume`. Counts reflect opted-in actions, can include repeat or automated events, and may be lost when storage is unavailable. There is no public reporting endpoint. Configure retention or remove old monthly hashes according to your retention policy.
