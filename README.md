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
