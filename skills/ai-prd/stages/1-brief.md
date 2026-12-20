# Stage 1: brief

**Role:** project manager. **Done when** someone who wasn't in the conversation could say what is being
built, for whom, and what is still undecided.

Create the project folder if needed (kebab-case name). Don't scaffold an app yet.

`docs/design-brief.md`, about one page:

- One line: what it is
- Who it's for, and the problem
- The core flow, in steps
- In scope and out of scope for the first version
- **Look:** the chosen direction and its source (see below). Never "not given"
- **Build target:** stack and host
- **Business rules:** who hosts, who pays, who owns accounts and data, which prices and platform names
  may appear
- Open inputs only the owner can supply

## Choose the look here

**Matching an existing brand?** Name the source and follow it. Skip the rest of this section.

Otherwise:

1. Start from real references: the owner's reference sheet if the house rules name one, or a photo, sign,
   menu, package or site they like. Note what to borrow from each (layout, type, mood), never copy it whole.
2. Make two or three directions in `design/directions/`, each showing the **same real screen** with the
   real words. These are throwaway sketches, not the start of the app.
3. Directions must differ in structure, not only color. Between any two, at least three of these change:
   **layout, type, corners and edges, density, imagery, motion**.
4. Compare them with the owner's look log, if the house rules name one. A new look differs from every
   logged look in at least three of the same six, unless it is meant to match.
5. In review mode the owner picks. In handsoff mode pick one and mark it `agent`. Write the choice in the
   brief as one line for each of the six, plus color, then add it to the look log.

`docs/DECISIONS.md`, kept through every stage:

| Stage | Decision | Options considered | Decided by | Why |
|---|---|---|---|---|

"Decided by" is `owner` or `agent`. In review mode, get an answer to anything that would change the
core flow. In handsoff mode, decide and mark it `agent`.
