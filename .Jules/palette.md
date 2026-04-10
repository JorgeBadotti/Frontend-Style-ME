## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2026-04-10 - Icon-Only Button Accessibility Pattern
**Learning:** The custom `Button` component when used with `variant="iconOnly"` does not automatically generate screen-reader accessible labels from its `Icon` children (which use Material Symbols ligatures). Screen readers will read the ligature string (e.g., "arrow_back_ios_new" instead of "Go back").
**Action:** Always explicitly provide an `aria-label` prop on `Button` components using `variant="iconOnly"` to ensure accessible naming for screen readers, regardless of the child `Icon` component.
