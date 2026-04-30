## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2026-04-30 - Ghost and Icon-Only Button ARIA Labels
**Learning:** Icon-only buttons (using `variant="iconOnly"` and `variant="ghost"`) across major screens like ShoppingBagScreen, ProfileScreen, ClosetScreen, and WardrobeGridScreen completely lacked `aria-label` attributes, making primary navigation and actions invisible to screen readers.
**Action:** Add explicit `aria-label` attributes to all instances of these button variants, especially when they only contain an `<Icon>` component, to ensure all navigation and core actions are accessible.
