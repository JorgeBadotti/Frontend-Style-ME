## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-23 - Material Symbol Ligature Screen Reader Hazard
**Learning:** The `Icon` component uses Google Material Symbols which renders text ligatures (e.g., "favorite"). Without an explicit `aria-label` on the parent `Button` (especially when `variant="iconOnly"`), screen readers will audibly read the ligature text to the user, creating a confusing experience.
**Action:** Always provide explicit `aria-label` attributes on icon-only buttons using the `Button` component so the ligature text is overridden or properly contextualized for assistive technologies.
