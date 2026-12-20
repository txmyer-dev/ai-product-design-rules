# Stage 5: hi-fi

**Role:** UI designer. **Reads:** mid-fi and the look in the brief. **Writes:** `design/ui-design/`.

**The look is an input, not your taste.** It was chosen in the brief. If the brief has none, go back and
choose it there first. Keep colors, type, corners and shadows in tokens.

- `theme.md`: tokens as CSS variables, plus a Tailwind mapping if the build uses Tailwind
- `color-roles.md`: each role, its use, and measured contrast ratios
- `layout-guidelines.md`: grid, density, elevation, motion
- `component-gallery.html`: the components in use, in all their states
- `accessibility-checklist.md`: WCAG 2.2 AA. Tick only what was tested, and say how

**Gate**

- Ratios are calculated, including for the supplied brand colors and the focus ring. Where a brand
  color fails as text, add a text-safe variant and tell the owner.
- The gallery was opened in a real browser.
- Beside the brief's look, each of its lines is visible on screen. Beside the look log, it still differs in
  at least three of the six, unless it is meant to match.
- Tokens use the same names as mid-fi.
