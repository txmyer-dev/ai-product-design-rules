# Stage 4: mid-fi

**Role:** product designer. **Reads:** lo-fi. **Writes:** `design/wireframes/midfi/`. Hierarchy,
components and states, in neutral colors. Layout, density and corners follow the look in the brief.

- `tokens.md`: spacing, type, radius, shadow, neutral and semantic color roles. If a design system
  exists, map to it instead of inventing one
- `components.md`: only components the screens use, with anatomy, states, keyboard behavior
- `screens/<screen>.md`: layout, components, state table, responsive behavior, errors
- `ui.html`: every screen in a phone frame and a browser frame, with its own markup. Don't embed `app/`

**Gate**

- Every lo-fi screen is represented.
- Every interactive element has default, hover, focus, disabled, loading, error and success defined,
  or marked not applicable.
- `ui.html` was opened in a real browser and looked at, at phone and desktop width. If you have no
  browser, say so in the report.
