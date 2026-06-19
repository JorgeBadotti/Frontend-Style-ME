## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-06-19 - Top-bar Icon Navigation Accessibility and Functionality
**Learning:** Top-bar navigation buttons (like "Go back" arrows) are frequently implemented as icon-only buttons without `aria-label`s and occasionally missing their `onClick` routing handlers, rendering them inaccessible and non-functional.
**Action:** Always verify that top-bar icon-only navigation buttons have both a descriptive `aria-label` (e.g., "Go back") and a functional `onClick` handler (e.g., `navigate(-1)`).
