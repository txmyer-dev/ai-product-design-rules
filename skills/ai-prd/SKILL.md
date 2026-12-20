---
name: ai-prd
description: Takes a product or multi-screen feature from a rough idea to a clickable prototype in six ordered stages (brief, PRD, lo-fi, mid-fi, hi-fi, prototype), with a gate between stages. USE WHEN ai-prd, write a PRD, plan this app, design this product, design workflow, wireframes, take this idea to a prototype, or a build request complex enough to have several screens, flows or undecided business rules. NOT FOR one-page edits, bug fixes, or code work that already has an approved spec.
license: MIT
---

# ai-prd

Think before building. Each stage is a cheap place to catch a mistake that is expensive in the next
one. That only works if the stages happen **in order**: wireframes written after the code describe
decisions, they don't make them.

Finished means: the owner can open each stage's files, see what was decided and why, and click
through a prototype that matches them.

## 1. Choose how much process

| Size | Stages |
|---|---|
| Copy fix, bug, small change | None. Don't use this skill |
| One page or small feature | `brief` → `prd` → `lofi`, then build |
| Several screens, a flow, or a product | All six |

## 2. Choose the mode

State which mode you are in with your first message.

- **review** (default when a person is in the conversation): stop after every stage, show the files,
  ask for approval, wait.
- **handsoff** (only when the person says to run without them, or nobody can answer): don't stop.
  Put every choice the owner would normally make in `docs/DECISIONS.md`.

In both modes, ask the **opening questions** once, together, before the brief:

1. Who is it for, and what should they be able to do at the end?
2. What should it look like? (A site, brand, design file, preset or saved references to follow.) Should
   it match something you already have, or look like its own thing?
3. What should it be built with, and where will it run?
4. Who hosts it, who pays, and who owns the accounts and data?
5. What must it not do, say or include?

Skip any the request already answers. In handsoff mode with nobody to answer, choose, and record the
choice. Never present a guess as the owner's decision.

## 3. House rules

Before the brief, read the first of these that exists, and follow it over this skill's defaults:
`HOUSE-RULES.md` in the project root, then `~/.config/ai-prd/HOUSE-RULES.md`. It holds the owner's
standing rules on copy, brand, pricing, hosting and looks. Don't copy its contents into public files.

## 4. Run the stages

Read a stage's file when you reach it, not before.

| # | Stage | Instructions | Writes |
|---|---|---|---|
| 1 | `brief` | [stages/1-brief.md](stages/1-brief.md) | `docs/design-brief.md`, `docs/DECISIONS.md` |
| 2 | `prd` | [stages/2-prd.md](stages/2-prd.md) | `docs/PRD.md` |
| 3 | `lofi` | [stages/3-lofi.md](stages/3-lofi.md) | `design/wireframes/lofi/` |
| 4 | `midfi` | [stages/4-midfi.md](stages/4-midfi.md) | `design/wireframes/midfi/` |
| 5 | `hifi` | [stages/5-hifi.md](stages/5-hifi.md) | `design/ui-design/` |
| 6 | `proto` | [stages/6-proto.md](stages/6-proto.md) | `app/`, `app/README-proto.md` |

Paths are relative to the project folder. For a feature inside an existing codebase, use
`docs/features/<feature-slug>/` as the project folder, and build the prototype where that codebase
expects it. Start the gate script with `--existing-app`, and put `README-proto.md` and the screenshots
or entry links in that folder's `app/`.

## 5. Close each stage with the gate script

It needs Node 18+. Run it from the project folder, using this skill's own path for the script:

```bash
node <skill>/scripts/stage.mjs start --mode review      # once, before the brief
node <skill>/scripts/stage.mjs done prd --by "owner"    # review: who approved it
node <skill>/scripts/stage.mjs done prd                 # handsoff: no approver
node <skill>/scripts/stage.mjs check                    # any time, and before you report
```

`done` refuses a stage that is out of order, is missing files, or has no approver in review mode. It
also refuses a design stage if `app/` already contains files. `--by` records a real approval; never
fill it in yourself. If Node isn't available, keep the same record by hand in `docs/STAGES.md`.

If a later stage changes an earlier decision, update the earlier file too and note it in
`docs/DECISIONS.md`.

## 6. Report

Say what was built and how to open it, the mode, the `check` result, the decisions the owner still
needs to confirm, and what was not tested. List `handsoff` choices first: those are the ones nobody
approved.

## Gotchas

- **Code first, documents later.** Seen in a real hands-off run: a complete app, then six stages of
  "design" that described it. Nothing was caught, because nothing was decided. `stage.mjs` blocks it.
- **Device-frame previews that embed the finished app** are screenshots, not mid-fi. The mid-fi page
  has its own markup and exists before `app/`.
- **Business rules hide in copy.** "Your own server" or "about $X a month" in a button or email is a
  commitment. Check every such line against the brief.
- **Sample data leaks.** Static titles, meta and Open Graph tags keep the sample name after the data
  file changes, and link previews read those without running JavaScript.
- **Notes in the deploy folder get published.** Keep READMEs and owner-only pages out of what ships.
- **An open look becomes the default look.** With no direction, agents drift to the same page: cream
  background, dark panel, elegant serif, big rounded cards. New colors don't fix it. Settle the look in
  the brief.
- **Brand colors can fail contrast.** Test the supplied palette too, not just the colors you add.
