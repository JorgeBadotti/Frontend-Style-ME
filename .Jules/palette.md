## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2026-03-25 - Icon-Only Button Action Bars
**Learning:** Action bars and avatar edit buttons frequently use `Button variant="iconOnly"` without an `aria-label`. Screen readers will fail to announce the purpose of these buttons because the `Icon` component does not default to `aria-hidden="true"` and only renders a ligature string.
**Action:** Whenever introducing a `Button variant="iconOnly"`, an explicit `aria-label` MUST be provided on the `Button` component itself, especially in top action bars and overlay buttons.
