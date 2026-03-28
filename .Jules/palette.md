## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-08-16 - Icon-Only Button ARIA Labels
**Learning:** Found multiple instances of icon-only buttons (like back, favorite, edit avatar) in `ShoppingBagScreen` and `ProfileScreen` that lacked `aria-label`s, rendering them completely opaque to screen readers.
**Action:** Always verify that any `<Button variant="iconOnly">` usage includes an explicit `aria-label` prop.
