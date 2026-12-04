# pyramid-results

See README.md for what this repo is.

## Backlog

The backlog lives in this repo: `docs/specs/<slug>/item.md`, one folder per feature or bug, in the harness-steps card format. Front matter: `title`, `kind` (feature or bug), `status` (idea, ready, doing, review, done, parked), `priority` 1 to 3, `tags`, `needs` (a question waiting on Joe), `pr`; then a `## Description`. `/backlog` shows and edits the cards, and the harness moves `status` and fills `needs` and `pr` as stages run. How far a card has got is read from the files beside `item.md` (requirements.md or bugfix.md, design.md, tasks.md, review.md), never copied into it. Add new work and questions for Joe as cards here, not on a shared board. The flat `docs/specs/*.md` files are older plans, not cards.
