## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2026-04-04 - Explicit aria-label for variant="iconOnly"
**Learning:** The `Button` component doesn't enforce or automatically apply an `aria-label` for the `variant="iconOnly"` prop, leading to inaccessible buttons like the back and favorite buttons in `ShoppingBagScreen`.
**Action:** Ensure `aria-label` is explicitly provided whenever `variant="iconOnly"` is used, to guarantee accessibility for screen readers.
