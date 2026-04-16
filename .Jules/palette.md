## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2024-03-20 - Missing ARIA labels on icon-only buttons
**Learning:** The Button component does not automatically generate aria-label attributes for variant="iconOnly". This leads to accessibility issues where screen readers only read the text ligature of the child Icon.
**Action:** Always provide explicit aria-label props when using Button with variant="iconOnly" to ensure accessibility for icon-only buttons.
