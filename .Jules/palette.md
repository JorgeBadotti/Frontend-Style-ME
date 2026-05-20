## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2026-05-20 - Missing ARIA labels on icon-only buttons
**Learning:** The Button component does not automatically generate aria-label attributes for variant="iconOnly" or icon-only variant="ghost" buttons, leading to a pervasive accessibility issue across multiple screens (ShoppingBagScreen, ProfileScreen, ClosetScreen, WardrobeGridScreen). Parent components must explicitly provide accessible names.
**Action:** Always verify and explicitly add aria-label props when using the Button component for icon-only actions, regardless of the variant used.
