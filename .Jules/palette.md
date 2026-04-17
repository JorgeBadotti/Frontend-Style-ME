## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2024-05-15 - Icon-only Buttons and pointer-events
**Learning:** Icon-only buttons without `aria-label` are inaccessible to screen readers. Elements within a `pointer-events: none` container (like a blurred top action bar) are unclickable.
**Action:** Always add `aria-label` to `variant="iconOnly"` buttons. Explicitly add `pointer-events: auto` to interactive elements inside `pointer-events: none` containers to restore clickability.
