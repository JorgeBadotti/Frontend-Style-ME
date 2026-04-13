## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2025-02-18 - Material Symbols Accessibility
**Learning:** Material Symbols icons use ligatures (text content like "arrow_back") which screen readers announce if not hidden. This creates a confusing experience (e.g., hearing "arrow underscore back").
**Action:** Ensure all `Icon` components using Material Symbols have `aria-hidden="true"` by default. Interactive icons must be wrapped in `Button` components with valid `aria-label`.
