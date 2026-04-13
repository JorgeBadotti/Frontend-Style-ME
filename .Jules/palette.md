## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2026-04-08 - Icon-Only Button Label Omissions
**Learning:** Found that `Button` components using `variant="iconOnly"` do not automatically enforce or apply an accessible name. For example, in the `ShoppingBagScreen` and `ProfileScreen`, buttons intended purely for icons lacked an `aria-label`, leaving them unreadable to assistive technologies.
**Action:** Explicitly define an `aria-label` on any `Button` component when `variant="iconOnly"` is used.
