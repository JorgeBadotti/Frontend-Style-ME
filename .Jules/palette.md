## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2026-06-16 - Shopping Bag Top Bar Interactivity & A11y
**Learning:** Icon-only buttons in top navigation bars (like 'Go back' and 'Favorite') often lack both interactive 'onClick' handlers and accessible names, resulting in broken navigation flows and poor screen reader experiences. List item action buttons also require dynamic ARIA labels (e.g., 'Remove [item name] from bag') for specific context.
**Action:** When updating or reviewing top-bar navigation components, always verify the presence of functional 'onClick' handlers (like 'navigate(-1)') and ensure all icon-only buttons possess descriptive, dynamic 'aria-label' attributes.
