## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2024-05-24 - Missing ARIA Labels on Icon-Only Buttons
**Learning:** The `Button` component with `variant="iconOnly"` or `variant="ghost"` and a nested `Icon` does not automatically receive an accessible name, making these critical navigation controls invisible to screen readers. Parent components must explicitly provide `aria-label`.
**Action:** Always add explicit `aria-label` props to `Button` components when using them as icon-only controls.
