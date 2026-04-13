## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2025-02-14 - Button Accessibility (Icon-only)
**Learning:** The `Button` component accepts `variant="iconOnly"` but does not enforce an `aria-label`. The `Icon` component defaults to readable ligature text by screen readers unless hidden, meaning parent icon-only buttons require explicit `aria-label` properties.
**Action:** Continue auditing and adding `aria-label` explicitly to instances of `<Button variant="iconOnly">` throughout the project to improve screen reader accessibility.
