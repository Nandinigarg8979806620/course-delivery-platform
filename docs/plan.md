# Plan

I split the work into four sessions: (1) read the brief and map the ten goals; (2) model persistent data, seed roles, and build authorization/state-machine routes; (3) build the responsive UI and connect all core actions; (4) seed realistic data, validate syntax, document decisions, and prepare deployment instructions.

The API came first because the brief makes server-side enforcement central. Course and lesson workflow came before dashboard visuals; enrollment and completion came next; bulk tools, history, and alerts followed; then the dashboard consumed the same persisted state. That order reduced the chance of a polished interface masking missing business rules.

This local implementation was sized as a focused 12-hour take-home. I estimated a managed SQL deployment would take more setup time than the core workflows, so I used a zero-dependency persistent store and documented the production migration path. I cut optional quizzes, certificates, emails, and file upload in favor of completing the required vertical slices. The deployed Render URL was manually tested for instructor sign-in, dashboard rendering, and inactivity alerts; a fuller API regression suite remains the next priority.
