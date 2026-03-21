## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2026-03-21 - Icon-only `Button` accessibility
**Learning:** The project's custom `<Button variant="iconOnly">` component does not enforce or automatically provide an `aria-label`, leading to inaccessible buttons (e.g., in `ShoppingBagScreen` and `ProfileScreen`) where the text content is just an icon ligature.
**Action:** Audit all `<Button variant="iconOnly">` usages and explicitly pass an `aria-label` prop. Future iterations should update the `Button` component types to make `aria-label` required when `variant` is `"iconOnly"`.
