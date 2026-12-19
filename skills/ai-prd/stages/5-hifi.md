# Stage 5: hi-fi

**Role:** UI designer. **Reads:** mid-fi and the look in the brief. **Writes:** `design/ui-design/`.

**The look is an input, not your taste.** Use the owner's source: live site, brand file, preset or
house rules. If there is none, in review mode show two or three clearly different directions on one
real screen and ask. In handsoff mode pick one, record it as an `agent` decision, and keep all of it in
tokens so it can be swapped.

- `theme.md`: tokens as CSS variables, plus a Tailwind mapping if the build uses Tailwind
- `color-roles.md`: each role, its use, and measured contrast ratios
- `layout-guidelines.md`: grid, density, elevation, motion
- `component-gallery.html`: the components in use, in all their states
- `accessibility-checklist.md`: WCAG 2.2 AA. Tick only what was tested, and say how

**Gate**

- Ratios are calculated, including for the supplied brand colors and the focus ring. Where a brand
  color fails as text, add a text-safe variant and tell the owner.
- The gallery was opened in a real browser.
- Tokens use the same names as mid-fi.
