## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2026-03-27 - Icon-Only Button Missing Aria Label
**Learning:** Found multiple usages of `Button variant="iconOnly"` without `aria-label` attributes, leaving them inaccessible for screen readers. The `Button` component doesn't force or warn about this for `iconOnly` variants.
**Action:** Always verify that `Button variant="iconOnly"` includes an explicit `aria-label` for accessibility.
