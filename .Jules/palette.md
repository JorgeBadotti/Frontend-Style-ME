## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2024-05-24 - Icon-Only Button Accessibility and Interaction
**Learning:** In the StyleMe app architecture, top-bar icon-only navigation buttons (e.g., 'Go back' arrows) often lack both `aria-label` attributes for accessibility and functional `onClick` handlers for interaction.
**Action:** Always provide explicit `aria-label` attributes to `variant="iconOnly"` Buttons and ensure functional interaction (like `navigate(-1)`) is implemented for navigation icons.
