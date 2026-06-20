## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-06-20 - Transparent Action Bar Interaction Pattern
**Learning:** Top action bars with 'pointer-events: none' used for visual layering cause nested navigation buttons to be non-interactive and inaccessible.
**Action:** Always explicitly apply 'pointer-events: auto' (or 'pointer-events-auto' class) directly to nested interactive elements within such containers, and ensure top-bar icon buttons possess functional 'onClick' handlers like 'navigate(-1)' alongside descriptive 'aria-label' attributes.
