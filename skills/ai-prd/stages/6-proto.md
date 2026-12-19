# Stage 6: prototype

**Role:** UI engineer. **Reads:** everything so far. **Writes:** `app/` and `app/README-proto.md`.

Build with the target in the brief. If none was given:

| Product | Default |
|---|---|
| Software with state or accounts | Next.js, TypeScript, Tailwind, shadcn/ui |
| A page or a simple site | Static HTML, CSS and JS |
| A site in a hosted builder | That builder; prototype in static HTML |

Check a tool's current setup command before running it; they change.

`README-proto.md`: how to run it, routes, which PRD states are reachable and how, what is mocked, known
gaps, and where it departs from the design files.

**Gate**

- It starts with the documented command, and build, type and lint checks pass where they exist.
- Every state in the PRD can be reached by clicking. Add a visible prototype toggle for states that
  depend on an outside service.
- Opened in a real browser at phone and desktop width, with no console errors.
- Keyboard works and focus is visible.
- Copy was rechecked against the house rules and the PRD's business check.
- Replace the sample data with different values and look again: titles, meta and share tags, exported
  files. Anything still showing the sample is a bug.
- Only files meant to be public are in what gets deployed.
- What needs a real device or a real account is listed as not tested.
