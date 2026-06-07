## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-06-07 - Missing Accessibility and Interaction on Icon-Only Navigation Buttons
**Learning:** Top-bar icon-only navigation buttons (e.g., 'Go back' arrows) in this app often lack both 'aria-label' attributes for screen readers and functional 'onClick' handlers (like 'navigate(-1)') for basic user interaction.
**Action:** When auditing legacy or newly migrated screens, explicitly check icon-only buttons for both a11y attributes and functional event handlers to ensure a complete, accessible user experience.
