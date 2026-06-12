## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-06-12 - Added ARIA labels to Icon Buttons
**Learning:** Found multiple instances where Icon-only buttons lacked `aria-label`s, negatively impacting accessibility for screen-readers.
**Action:** Adding `aria-label`s to Icon-only Buttons components where `variant="iconOnly"` and `variant="ghost"` are used.
