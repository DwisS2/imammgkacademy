# JLPT Theory Content Lifecycle

Theory content has three statuses: `draft`, `published`, and `archived`.

Only `published` rows with `is_archived = false` are active. Active rows are the only rows served to learners, accepted by progress tracking, used in quiz start validation, and counted in lesson denominators.

## Delete Rules

Unused items can be hard-deleted. Used items are archived instead of deleted so historical progress, bookmarks, attempts, answers, and admin monitoring remain readable.

Usage includes bookmarks, item progress, lesson resume pointers, quiz answer rows, and quiz attempt question snapshots.

## Stable Identity

Edits preserve `theory_items.id`. Reordering must update `position` only and must not recreate rows. Imports must append new rows or update existing rows by explicit `id`. Omitted rows from an import should be archived or hard-deleted through the same delete guard.

## Edit Versioning

Minor edits fix text, formatting, examples, media URLs, or explanations without changing the correct answer or lesson membership. They increment `content_version` and keep the same active item identity.

Major edits change level, type, unit, or quiz-correct answer semantics. They should be treated as a new content decision: either create a new item ID or archive the old item and publish a replacement. Existing quiz attempt snapshots remain historical and are not recomputed.
