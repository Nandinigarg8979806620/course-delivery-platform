# Submission

Fill this in and commit it. This is the first file we open.

## Links

- **GitHub repository:** https://github.com/Nandinigarg8979806620/course-delivery-platform
- **Live application:** https://course-delivery-platform.onrender.com

## Notes for the reviewer

Deployed on Render's free web-service plan. The service may spin down after inactivity, so its first request can take 50 seconds or more. The application uses a local JSON persistent store for self-contained evaluation; Render's free tier has no persistent disk, so data can reset when the instance restarts. Use a persistent disk or migrate the store to Postgres/Supabase before a multi-instance deployment.

## Demo credentials

| Role | Email | Password |
|------|-------|----------|
| Instructor | instructor@courseflow.test | DemoPass123! |
| Learner | learner@courseflow.test | DemoPass123! |

## Stack

| Layer | What you used | Why |
|-------|---------------|-----|
| Frontend | Vanilla JavaScript, CSS | Lightweight responsive UI with no build step |
| Backend | Node.js built-in HTTP server | One same-origin deployable service |
| Database | JSON persistent store | Self-contained local demo with documented SQL migration path |
| Hosting | Not deployed | Suggested: Render/Railway with persistent disk, or replace store with Supabase then deploy |

## Goal checklist

Mark each honestly. Partial is fine — say what is partial.

| # | Goal | Status | Notes |
|---|------|--------|-------|
| 1 | Accounts and roles | Done | Session authentication and server-side role checks. |
| 2 | Courses | Done | Create, edit API, archive and restore without deleting history. |
| 3 | Lessons inside courses | Done | Add, edit/reorder API, remove, ordered detail view. |
| 4 | Course and progress states | Done | Guarded course states, non-empty publish rule, derived learner progress. |
| 5 | Enrollment | Done | Self-enrollment and instructor enrollment APIs with per-learner records. |
| 6 | Finding courses | Done | Server-side search, filter, sort, pagination, and total. |
| 7 | Bulk enrollment | Done | Per-address outcome plus server-generated CSV. |
| 8 | Dashboard | Done | Headline metrics, state/course breakdown, eight-week chart. |
| 9 | History you cannot rewrite | Done | Append-only activity and comment log. |
| 10 | Inactivity alerts | Done | >14-day alert calculation, dismissal, and reappearance after new inactivity. |

## How much time did you actually spend?

<Record actual time before submitting.>

## What would you do next, with another 12 hours?

Move persistence to Postgres, add a scheduled alert job and test suite, create instructor course editing controls in the UI, add CSV upload parsing, and deploy with monitoring.

## What are you least happy with in this codebase, and why?

The JSON store is intentionally simple but is not appropriate for concurrent production writes or multiple server instances. It was a delivery-speed trade-off, with a relational migration plan documented in `docs/schema.md`.
