## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-24 - Missing Navigation Action on Top Bar Icons
**Learning:** Top-bar icon-only navigation buttons (e.g., 'Go back' arrows) often lack both accessibility labels (`aria-label`) and functional `onClick` handlers, creating a frustrating experience where users click visually distinct back buttons that do nothing.
**Action:** When adding `aria-label` attributes to icon-only navigation buttons, always verify they have an `onClick` handler (like `navigate(-1)`) attached to make them fully functional.
