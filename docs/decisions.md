# Decisions

## Decision 1

- **Chose:** A same-origin Node HTTP server with a vanilla JS client.
- **Rejected:** Separate React, Express, and API-hosting projects.
- **Why:** The assignment values complete workflows over framework choice; one deployable process reduces configuration and CORS risk.

## Decision 2

- **Chose:** Server-calculated authorization, visibility, catalogue filtering, and aggregates.
- **Rejected:** Hiding UI controls or filtering a full course list in the browser.
- **Why:** This directly meets the brief and prevents a learner from discovering drafts or another learner's records through an API call.

## Decision 3

- **Chose:** Explicit transition guards for Draft → Published → Archived and derived enrollment progress.
- **Rejected:** A generic `status` PATCH endpoint.
- **Why:** Named transition endpoints make illegal moves impossible to overlook and provide focused error messages such as the empty-course publish rule.

## Decision 4

- **Chose:** Append-only activity records, including comments, with no mutation endpoint.
- **Rejected:** Editable comment CRUD.
- **Why:** The history requirement is stronger than an ordinary discussion feature; immutable audit evidence is the right default.

## Decision 5

- **Chose:** Recompute alert eligibility using the `lastProgressAt` snapshot stored in each alert.
- **Rejected:** A permanently dismissed boolean per learner/course.
- **Why:** A permanent dismissal would violate the requirement that a learner who engages then goes inactive again must return to alerts.

## Decision 6

- **Chose:** A persistent JSON store for the take-home build, with a documented SQL migration path.
- **Rejected:** Starting with Supabase/Postgres before feature completion.
- **Why:** It permits reproducible evaluation with no external account or key. **Later reversed:** The initial plan was to use a managed relational service; I changed this after weighing deployment setup against the time budget and made the storage boundary explicit instead.
