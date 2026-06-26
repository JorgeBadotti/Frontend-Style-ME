## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-10-24 - Icon Component Ligature Accessibility
**Learning:** The Icon component utilizes Google Material Symbols, which renders ligature text. When used in icon-only buttons, this text is read by screen readers unless an explicit `aria-label` is provided on the parent button. Parent components must explicitly provide accessible names to prevent confusion.
**Action:** Always provide an explicit `aria-label` on `variant="iconOnly"` and `variant="ghost"` buttons, especially since they do not auto-generate accessibility attributes.
