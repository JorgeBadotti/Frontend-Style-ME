## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2026-04-09 - Material Symbol Ligatures Read Incorrectly
**Learning:** The `Icon` component uses Google Material Symbols ligatures. Without an explicit `aria-label` on the parent `Button` (especially for `variant="iconOnly"`), screen readers will read the raw ligature text (like "arrow_back_ios_new"), leading to a confusing UX.
**Action:** Always provide explicit `aria-label` props on icon-only buttons to override the ligature text.
