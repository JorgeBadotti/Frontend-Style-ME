## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-22 - Icon-Only Action Buttons Context and Handlers
**Learning:** Discovered a pattern where top-bar icon-only navigation buttons (e.g., 'Go back' arrows) were missing functional `onClick` handlers alongside their missing `aria-label` attributes, and action buttons in lists lacked context.
**Action:** When adding `aria-label` to icon-only buttons, also verify if navigational buttons need `onClick={...}` restored, and use dynamic labels (e.g. `aria-label={\`Remove ${item.name}\`}`) for list items to provide context.
