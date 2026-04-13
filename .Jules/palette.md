## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2026-04-02 - Adding Accessible Names to Icon-Only Buttons
**Learning:** Found multiple instances where the `Button` component with `variant="iconOnly"` lacked an accessible name, rendering it effectively invisible or confusing to screen reader users (e.g., in `ShoppingBagScreen` and `ProfileScreen`). The `Icon` component does not provide a default fallback name.
**Action:** Always provide explicit `aria-label` props to any icon-only button to clearly communicate its action to assistive technologies.
