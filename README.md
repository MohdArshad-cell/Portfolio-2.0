# Arshad_OS · Mohd Arshad

**[Live portfolio](https://portfolio-2-0-sigma-gray.vercel.app/) · [Résumé](https://portfolio-2-0-sigma-gray.vercel.app/asset/ARSHAD.pdf) · [LinkedIn](https://www.linkedin.com/in/mohd-arshad-156227314) · [GitHub](https://github.com/MohdArshad-cell)**

I’m Mohd Arshad, a software engineer at HireEase based in Lucknow, India. I build backend services and AI applications with Java, Spring Boot, Python and FastAPI. This portfolio brings together **8 project case studies, 7 interactive labs, an architecture playground and 11 engineering articles**.

[![Arshad_OS homepage with project, résumé and job comparison links beside an interactive architecture diagram](docs/portfolio.jpg)](https://portfolio-2-0-sigma-gray.vercel.app/)

## Where to start

- **Review my work.** Browse [professional experience](https://portfolio-2-0-sigma-gray.vercel.app/#experience) or [compare a job description](https://portfolio-2-0-sigma-gray.vercel.app/compare) with evidence from specific projects and roles. The comparison runs in your browser and sends no pasted text to the server or an AI model.
- **Try the flagship project.** Open [Career Catalyst](https://carrer-catalyst.vercel.app/) or follow the [résumé generation pipeline](https://portfolio-2-0-sigma-gray.vercel.app/logs/resume-generation) from a job description to a finished PDF.
- **Explore a design decision.** In the [FlashTix lab](https://portfolio-2-0-sigma-gray.vercel.app/lab/flashtix), leave one seat and two buyers selected, then choose **Compare**. The unprotected path confirms both buyers. The atomic path confirms one and rejects the other. [Read how the locking strategies differ](https://portfolio-2-0-sigma-gray.vercel.app/logs/lock-comparison).
- **Experiment with routing.** Open the [architecture playground](https://portfolio-2-0-sigma-gray.vercel.app/#playground). Disable service B, fail the database, then step through three failed batches. Restore the database and watch the backlog drain.
- **Check the evidence.** The [engineering decisions](https://portfolio-2-0-sigma-gray.vercel.app/decisions) explain five trade-offs. The [component benchmarks](https://portfolio-2-0-sigma-gray.vercel.app/benchmarks) include a [reproducible runner](public/examples/components.py) and samples for [rank fusion](public/examples/fusion.csv), [cache lookups](public/examples/cache.csv) and [circuit recovery](public/examples/breaker.csv).

## Projects

Select a project for its architecture, design trade-offs and failure cases. The [system design lab](https://portfolio-2-0-sigma-gray.vercel.app/lab) uses educational simulations. For an example with measured results, see the [Spring Boot baseline](https://portfolio-2-0-sigma-gray.vercel.app/logs/spring-baseline), [runner](public/examples/benchmark.py) and [raw timings](public/examples/baseline.csv).

| Case study | Engineering focus | Explore |
| --- | --- | --- |
| [Career Catalyst](https://portfolio-2-0-sigma-gray.vercel.app/project/careercatalyst) | Tailor a résumé to a job description and generate a PDF with FastAPI, Gemini and LaTeX. | [Lab](https://portfolio-2-0-sigma-gray.vercel.app/lab/careercatalyst) · [Code](https://github.com/MohdArshad-cell/Career-Catalyst) |
| [FusionRAG](https://portfolio-2-0-sigma-gray.vercel.app/project/fusionrag) | Combine keyword and vector search, then trace an answer back to its source. | [Lab](https://portfolio-2-0-sigma-gray.vercel.app/lab/fusionrag) · [Code](https://github.com/MohdArshad-cell/FusionRAG) |
| [SentinelLedger](https://portfolio-2-0-sigma-gray.vercel.app/project/sentinelledger) | Reconcile a payment when a wallet update loses its acknowledgement. | [Lab](https://portfolio-2-0-sigma-gray.vercel.app/lab/sentinelledger) · [Code](https://github.com/MohdArshad-cell/Sentinal-Ledger) |
| [FlashTix](https://portfolio-2-0-sigma-gray.vercel.app/project/flashtix) | Prevent two buyers from booking the same seat with Redis and PostgreSQL. | [Lab](https://portfolio-2-0-sigma-gray.vercel.app/lab/flashtix) · [Code](https://github.com/MohdArshad-cell/FlashTix) |
| [EventPulse](https://portfolio-2-0-sigma-gray.vercel.app/project/eventpulse) | Retry webhook deliveries and replay parked events after an outage. | [Lab](https://portfolio-2-0-sigma-gray.vercel.app/lab/eventpulse) · [Code](https://github.com/MohdArshad-cell/EventPulse) |
| [GateFlow](https://portfolio-2-0-sigma-gray.vercel.app/project/gateflow) | Compare token bucket and sliding window limits across two servers. | [Lab](https://portfolio-2-0-sigma-gray.vercel.app/lab/gateflow) · [Code](https://github.com/MohdArshad-cell/GateFlow) |
| [StreamFlow](https://portfolio-2-0-sigma-gray.vercel.app/project/streamflow) | Trace a notification from Kafka through MongoDB to a Redis cache. | [Lab](https://portfolio-2-0-sigma-gray.vercel.app/lab/streamflow) · [Code](https://github.com/MohdArshad-cell/StreamFlow) |
| [README Pro](https://portfolio-2-0-sigma-gray.vercel.app/project/readme-pro) | Review a generated architecture diagram and README diff before merging. | [Review](https://portfolio-2-0-sigma-gray.vercel.app/project/readme-pro#review) · [Code](https://github.com/MohdArshad-cell/README-ENGINE) |

[Developer view](https://portfolio-2-0-sigma-gray.vercel.app/?view=developer) expands the technical details. Press <kbd>Ctrl</kbd> + <kbd>K</kbd> or <kbd>⌘</kbd> + <kbd>K</kbd> to search projects, articles, labs and actions.

## Writing and research

The [engineering articles](https://portfolio-2-0-sigma-gray.vercel.app/logs) include walkthroughs of [Kafka consumer recovery](https://portfolio-2-0-sigma-gray.vercel.app/logs/kafka-recovery), [hybrid retrieval](https://portfolio-2-0-sigma-gray.vercel.app/logs/hybrid-retrieval) and [double-entry ledgers in Java](https://portfolio-2-0-sigma-gray.vercel.app/logs/double-entry).

I presented **GeoSentinel**, co-authored with Mohammad Anas, at the International Conference on AI in Digital Growth (ADG 2026). The [research walkthrough](https://portfolio-2-0-sigma-gray.vercel.app/research/geosentinel) explains the methodology and uses a separate example from UN voting records to show how the choice of denominator changes a result.

## Run locally

The site uses **Next.js 16** with the App Router, **React 19**, **TypeScript**, **Tailwind CSS** and **Mermaid**. Install Node.js 20.9 or newer and npm. No API key is required to explore the portfolio.

```bash
git clone https://github.com/MohdArshad-cell/Portfolio-2.0.git
cd Portfolio-2.0
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Try [the lab](http://localhost:3000/lab) or select **Ask AI** and enter `projects Kafka`, `resume`, `contact`, `blog` or `compare`. These commands work locally without Gemini.

| Command | Purpose |
| --- | --- |
| `npm test -- --runInBand` | Run automated checks for the interface, simulation model, guide, content links and timing summaries |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Build the production site and validate types |
| `npm start` | Serve the production build locally |

## Configuration and maintenance

All settings are optional. Keep local secrets in an untracked `.env.local`.

| Variable | Purpose |
| --- | --- |
| `GEMINI_API_KEY` | Enable streamed AI answers. Gemini receives the question, recent conversation context and approved portfolio facts. |
| `SITE_URL` | Set the absolute site origin used for metadata and the sitemap. |

<details>
<summary><strong>Update projects, articles and profile information</strong></summary>

- Edit [profile records](data/profile.ts) for experience, education, research and credentials. The [assistant context](data/technical-context.ts) selects the public fields available to Gemini.
- Add a unique ID and rank to [project records](data/projects.ts). Keep `published` false while drafting. Add decisions, examples, failure modes and sources to [case studies](data/studies.ts), then set `caseStudyReady` when the page is ready.
- Register simulations in [lab data](data/labs.ts) and the [lab route](app/lab/%5Bid%5D/page.tsx). Connect the project through `labId`.
- Add Markdown to [content/logs](content/logs). The filename becomes the URL slug. Include a title, quoted ISO date, description, tags and an optional matching `projectId`. Use `draft: true` to keep a post out of public listings.
- The [local guide](lib/guide.ts) answers the suggested questions without an API key. Use [decision records](data/decisions.ts) to link design notes, case studies and experiments.
- To rerun the component benchmarks, follow the instructions on /benchmarks in a fresh directory. The runner extracts pinned modules from local Git repositories. Update the CSVs, conditions, coverage, date and expected results together after verifying any replacement run.
- The [comparison logic](lib/compare.ts) checks up to 6,000 characters and 50 distinct requirements. Review the evidence links for seniority, duration and unrecognized terms.

Run `npm run lint` and `npm run build` before publishing. Keep illustrative results separate from measured performance.

</details>

<details>
<summary><strong>Configure optional aggregate counters</strong></summary>

Counters are off by default. Before enabling them, review host access logs, data retention and the Redis provider. To enable the visitor opt-in control, configure the following server variables at build and runtime, then rebuild.

- Set `PORTFOLIO_METRICS` to `enabled`.
- Set `PORTFOLIO_REDIS_REST_URL` to an HTTPS Redis REST endpoint accepting a JSON command array.
- Set `PORTFOLIO_REDIS_REST_TOKEN` to a server-only bearer token with permission to increment fields on `portfolio:*` hashes.

The checkbox below the page content starts unchecked. Consent lasts until the visitor disables it or reloads. Do Not Track and Global Privacy Control suppress counts. Each event sends one allowed name to `/api/metrics` without cookies, referrer or request body. The server increments a UTC monthly hash. The application stores no visitor IDs, IP addresses, URLs, messages or job descriptions in these counters. Normal hosting infrastructure can independently receive connection metadata.

Read the month in your Redis console with `HGETALL portfolio:2026-12`, substituting the desired month. Fields are `study.<project-id>`, `demo.<project-id>` and `resume`. Counts reflect opted-in actions, can include repeat or automated events, and may be lost when storage is unavailable. There is no public reporting endpoint. Configure retention or remove old monthly hashes according to your retention policy.

</details>
