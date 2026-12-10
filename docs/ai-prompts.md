# AI prompts

## Understand the assignment

### Prompt

“Inspect the supplied ZIP, read the README, submission file, and all documentation templates, then map the ten stated goals before implementation.”

### What I got

An implementation checklist covering the roles, state transitions, server-side query requirements, reporting, activity history, and inactivity rule.

### What I corrected

I treated the README as authoritative and did not adopt additional business rules from the surrounding request.

## Build the application

### Prompt

“Build a compact, dependency-free Node application that implements course delivery with server authorization, durable records, and a polished responsive interface.”

### What I got

The server routes, seeded demo data, and browser interface in this repository.

### What I corrected

The first generated server version had a missing parenthesis in the course-detail response. I ran `node --check`, corrected the response expression, and checked both server and client parsing again.

## Document the work

### Prompt

“Write concise architecture, schema, plan, and technical decision notes that candidly identify the local persistent-store trade-off and deployment boundary.”

### What I got

The completed documentation files.

### What I corrected

I did not claim that browser or live-host testing happened because the development sandbox could not bind localhost for runtime requests.

## Audit and regression coverage

### Prompt

“Evaluate the deployed application against every mandatory goal, test the real API where possible, and fix demonstrated gaps rather than merely describing them.”

### What I got

The audit identified missing category/instructor controls and pagination in the catalogue UI, a missing per-course dashboard breakdown, weak SHA-256 password storage, and incomplete deployment metadata.

### What I corrected

I replaced password storage with salted `scrypt`, enabled secure cookies under HTTPS, added server validation for empty updates, added the missing catalogue and dashboard controls, and introduced a Node regression test. The first test run could not connect to an isolated loopback server because the sandbox blocked sockets; I reran the same suite with local socket permission and it passed.
