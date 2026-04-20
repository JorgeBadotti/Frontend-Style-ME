## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-23 - Material Symbols Ligature Accessibility
**Learning:** The `Icon` component renders Material Symbol ligatures directly (e.g., `<span class="material-symbols-outlined">chevron_left</span>`) without setting `aria-hidden="true"`. Because of this, screen readers will announce the literal ligature text (like "chevron left", "favorite", or "more horiz") to users if the parent button lacks an accessible name.
**Action:** When using the `Icon` component inside interactive elements (especially `variant="iconOnly"` or `variant="ghost"` icon-only buttons), always explicitly provide an `aria-label` on the parent button. In the future, consider updating the `Icon` component to default to `aria-hidden="true"`.
