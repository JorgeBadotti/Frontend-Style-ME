## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-23 - Material Symbols Ligature Text Accessibility
**Learning:** The `Icon` component uses Google Material Symbols via the `material-symbols-outlined` class and ligature text, but does not default to `aria-hidden="true"`. Without explicit `aria-label`s on parent elements like icon-only buttons, screen readers read the raw ligature text (e.g., "edit" or "favorite").
**Action:** When using `Icon` components inside icon-only buttons or similar elements, always provide an explicit `aria-label` on the parent to ensure accessibility and prevent screen readers from reading the ligature text.
