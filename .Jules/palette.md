## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2026-05-04 - Icon-only Buttons Require Explicit ARIA Labels
**Learning:** The Button component does not automatically generate aria-label attributes for variant='iconOnly' or variant='ghost' buttons, leading to inaccessible controls for screen readers.
**Action:** Always verify icon-only and ghost buttons have explicit aria-label props assigned when using the Button component.
