## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2025-02-12 - Missing Navigation Handlers and Generic Action Context
**Learning:** The application has a pattern where top navigation buttons (like "go back") lack click handlers, and item-specific actions in lists use generic text without dynamic context, leading to broken UX and poor screen reader experiences.
**Action:** Ensure all top navigation buttons have functional handlers (`navigate(-1)`) and list item actions use dynamic `aria-label`s to provide explicit context.
