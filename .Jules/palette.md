## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2026-03-17 - Icon-Only Buttons without ARIA Labels
**Learning:** The `Button` component when used with `variant="iconOnly"` does not enforce or automatically generate an `aria-label`. This pattern has been repeated in multiple screen components (e.g., ProfileScreen, ShoppingBagScreen).
**Action:** Always verify and manually add `aria-label` attributes when using `Button` with `variant="iconOnly"` to maintain accessibility.
