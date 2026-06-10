## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-06-10 - Dynamic ARIA Labels for List Action Buttons
**Learning:** In lists or grids (like a shopping bag), buttons with generic visual text such as "Remove" or "Edit" lack sufficient context for screen reader users when read out of sequence.
**Action:** Always provide dynamic, descriptive `aria-label` attributes on list item action buttons (e.g., `aria-label={\`Remove ${item.name} from bag\`}`) to ensure screen reader users have the full context of the action being taken.
