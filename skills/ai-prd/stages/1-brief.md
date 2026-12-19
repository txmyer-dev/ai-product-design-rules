# Stage 1: brief

**Role:** project manager. **Done when** someone who wasn't in the conversation could say what is being
built, for whom, and what is still undecided.

Create the project folder if needed (kebab-case name). Don't scaffold an app yet.

`docs/design-brief.md`, about one page:

- One line: what it is
- Who it's for, and the problem
- The core flow, in steps
- In scope and out of scope for the first version
- **Look:** the source the owner named, or "not given"
- **Build target:** stack and host
- **Business rules:** who hosts, who pays, who owns accounts and data, which prices and platform names
  may appear
- Open inputs only the owner can supply

`docs/DECISIONS.md`, kept through every stage:

| Stage | Decision | Options considered | Decided by | Why |
|---|---|---|---|---|

"Decided by" is `owner` or `agent`. In review mode, get an answer to anything that would change the
core flow. In handsoff mode, decide and mark it `agent`.
