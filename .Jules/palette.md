## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2024-06-30 - Button component variant="iconOnly" accessibility
**Learning:** The `Button` component when used with `variant="iconOnly"` does not automatically enforce or apply accessible names. Furthermore, elements inside containers with `pointer-events: none` must be explicitly given `pointer-events: auto` to be interactable.
**Action:** Always provide explicit `aria-label` attributes to `Button` elements when using `variant="iconOnly"` and explicitly set `pointerEvents: 'auto'` on buttons nested inside non-interactive wrapper elements.
