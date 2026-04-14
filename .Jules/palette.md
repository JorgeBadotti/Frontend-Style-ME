## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-24 - Missing ARIA Labels on Icon-Only Buttons
**Learning:** The `Button` component accepts an `icon` prop, but when using child `Icon` components to apply custom sizes (e.g. `size="xs"`), parent buttons (like icon-only buttons) must explicitly provide an `aria-label` to ensure accessibility and prevent screen readers from reading the ligature text.
**Action:** Always provide an explicit `aria-label` on `Button` components that only contain an `Icon` child, especially when the icon name is a ligature string.
