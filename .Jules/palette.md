## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2026-06-22 - Action Bar Pointer Events Pattern
**Learning:** The application uses `pointer-events: none` on top action bar containers (like `.topActionBar`) to allow clicks to pass through to underlying elements. This inadvertently disables nested interactive elements like back buttons.
**Action:** When adding accessibility/UX improvements to top action bars, verify parent container styles. Do not remove `pointer-events: none` from the parent; instead, explicitly add `style={{ pointerEvents: 'auto' }}` to the nested buttons to preserve the intended visual interaction model.
