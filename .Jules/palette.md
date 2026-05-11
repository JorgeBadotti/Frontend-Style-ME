## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2024-05-11 - Icon Buttons Accessibility
**Learning:** The Icon component uses Material Symbol ligatures which are read aloud by screen readers (e.g., 'arrow_back_ios_new') if parent buttons lack an aria-label.
**Action:** Always add aria-label attributes to Button components with variant='iconOnly' to prevent screen readers from reading raw ligature text.
