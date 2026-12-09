# Schema

The local persistent store has the following collections; IDs are integer sequences and timestamps are ISO-8601 strings.

| Collection | Fields |
|---|---|
| users | `id`, `name`, unique `email`, `role` (`instructor`/`learner`), `passwordHash`, `createdAt` |
| courses | `id`, `title`, `description`, `category`, `status` (`draft`/`published`/`archived`), `instructorId`, `createdAt`, `updatedAt` |
| lessons | `id`, `courseId`, `title`, `content`, positive `position` |
| enrollments | `id`, `courseId`, `learnerId`, `progress`, `completedLessonIds`, `lastProgressAt`, `enrolledAt`, `completedAt` |
| activity | `id`, `courseId`, `actorId`, `type`, `message`, `createdAt` |
| alerts | `id`, `courseId`, `learnerId`, `progressAt`, `dismissed`, `createdAt` |

An instructor has many courses; a course has many lessons and activity records. Learners and courses are many-to-many through enrollments. Alerts belong to a course/learner pair and deliberately include the last-progress timestamp, which lets a dismissed alert stay gone until the learner makes new progress and later becomes inactive again.

In a production relational migration, enforce unique `users.email`, unique `(course_id, learner_id)` enrollment, foreign keys, lesson `(course_id, position)`, and enum/check constraints in Postgres. This compact local store enforces cross-record and state-machine constraints in application code because it has no query engine: empty courses cannot publish; only legal course transitions work; learners cannot update others' enrollment. `lessonCount`, enrollment counts, and percentages are calculated on reads rather than stored, avoiding stale counters.

At 100× data, in-memory scans for search, dashboard counts, and alert regeneration would become the first bottleneck. The migration path is indexed SQL queries on `(status, instructor_id)`, `(course_id, learner_id)`, `(course_id, position)`, and `(progress, last_progress_at)`, plus scheduled alert creation.
