## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2026-04-21 - Icon-only buttons lacking ARIA labels
**Learning:** The `Button` component does not automatically generate `aria-label` attributes for `variant="iconOnly"` buttons; parent components must provide accessible names to prevent screen readers from reading ligature text.
**Action:** Add explicit `aria-label` props to all icon-only buttons to ensure accessibility without losing visual formatting.
