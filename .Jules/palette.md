## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-24 - Icon-only buttons accessibility
**Learning:** The `Icon` component uses Material Symbols via the `material-symbols-outlined` class, rendering ligatures (e.g., `favorite` or `edit`). When used inside icon-only buttons, if an `aria-label` is not explicitly set, screen readers will announce the ligature text (e.g., "favorite button") which may not make sense contextually, rather than the action itself (e.g., "Add to favorites button").
**Action:** Always provide explicit `aria-label` attributes on `Button` components when using `variant="iconOnly"` to ensure screen readers announce the action properly instead of the icon's ligature text.
