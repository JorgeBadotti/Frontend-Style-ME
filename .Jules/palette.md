## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2024-06-03 - Missing ARIA Labels on Icon-Only Buttons
**Learning:** The `Button` component does NOT automatically generate `aria-label` attributes for `variant="iconOnly"` or `variant="ghost"` icon-only buttons, and the `Icon` component does not default to `aria-hidden="true"`.
**Action:** Explicitly provide `aria-label` props to all icon-only buttons to prevent screen readers from reading the ligature text and to ensure accessibility.
