## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-23 - Button variant="iconOnly" Missing ARIA Labels
**Learning:** The `Button` component with `variant="iconOnly"` does not enforce or automatically apply `aria-label` attributes. This leads to silent accessibility failures where screen readers cannot announce the button's purpose, despite visually appearing as an icon button.
**Action:** When using `<Button variant="iconOnly">` with child `Icon` components, explicitly provide an `aria-label` prop on the `Button` to ensure screen reader accessibility.
