## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-23 - Missing ARIA Labels on Shopping Bag & Profile Icon Buttons
**Learning:** Icon-only action buttons in overlays and profile screens (like the 'Edit Avatar' button, 'Back' and 'Favorite' buttons in `ShoppingBagScreen`) frequently omit accessible names. This creates a significant accessibility gap for screen reader users who cannot interpret the icon visually.
**Action:** Always verify that every `Button` with `variant="iconOnly"` has an explicit `aria-label` providing clear context (e.g., "Edit Avatar" instead of just "Edit").
