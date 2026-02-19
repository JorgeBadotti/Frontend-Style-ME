## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-23 - Material Symbols Accessibility
**Learning:** Material Symbols render as text ligatures (e.g., "arrow_back"). Screen readers announce this raw text if not hidden, creating confusion.
**Action:** Added `aria-hidden="true"` by default to the `Icon` component. This forces developers to use accessible labels on parent buttons (or explicit `role="img"` with labels on the icon if standalone), which is a better pattern.
