## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2024-05-31 - Missing Aria Labels on Icon-Only Buttons
**Learning:** Found a recurring pattern where Button components with variant="iconOnly" were missing aria-labels. Because the underlying Icon component uses Material Symbols text ligatures without an explicit aria-hidden by default, screen readers might incorrectly announce the icon ligature text instead of the button's purpose.
**Action:** Consistently apply aria-label props to all variant="iconOnly" and icon-heavy variant="ghost" buttons to ensure meaningful screen reader announcements.
