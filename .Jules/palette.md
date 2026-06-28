## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-06-28 - Blocked Interactive Elements in Action Bars
**Learning:** Container elements (like `.topActionBar`) using `pointer-events: none` to avoid blocking background interactions will also block clicks on nested buttons unless those buttons explicitly reset `pointer-events: auto`. Back buttons in top bars were found lacking `aria-label`s and `onClick` handlers.
**Action:** When applying `pointer-events: none` to layout containers, always explicitly set `pointer-events: auto` on nested interactive components, ensure `aria-label`s are defined, and verify the `onClick` handler functions.
