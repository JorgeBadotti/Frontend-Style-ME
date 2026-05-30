## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2026-05-30 - Material Symbols Screen Reader Ligature Issue
**Learning:** The Icon component uses Material Symbols ligature text (e.g., 'arrow_back_ios_new') which is read aloud by screen readers if the parent icon-only Button lacks an accessible name. This creates a confusing experience for non-sighted users.
**Action:** Always provide explicit aria-label props on Button components when variant='iconOnly' or variant='ghost' without visible text to mask the ligature text.
