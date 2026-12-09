# Architecture

CourseFlow is a same-origin Node.js application with three deliberately small pieces: `public/` is a responsive vanilla-JS client; `server.js` is an HTTP API and static-file server; and `data/store.json` is the persistent data store. This keeps deployment to one free service straightforward while retaining a clear API boundary for a later React client or managed database.

The browser never decides permission. It sends JSON to `/api/*`; the server looks up the HttpOnly session cookie, checks the role, validates the requested state change, writes the store, then returns JSON. Static HTML/CSS/JS are only an interaction layer. The server also generates CSV rather than exposing raw enrollment data.

For example, when a learner completes a lesson: the client POSTs to `/api/courses/:courseId/lessons/:lessonId/complete`; the server requires a learner session, confirms the enrollment and lesson belong together, appends the lesson ID only once, updates `lastProgressAt`, derives the progress state from completed lesson count, persists the result, and returns the new enrollment. The UI then refetches the course detail.

The application runs as one Node process locally or on a free Node host. For production, the JSON store is the first moving part to replace with Postgres/Supabase; the API contract and client need not change. I deliberately did not build quizzes, certificates, uploads, email sending, or a separate frontend deployment: none is required for the ten goals, and each would dilute time from authorization and workflow correctness.
