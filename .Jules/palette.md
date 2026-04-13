## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2026-04-01 - Missing ARIA Labels on Icon-Only Buttons
**Learning:** Found that `Button` components configured with `variant="iconOnly"` and an `Icon` child do not automatically generate or enforce an accessible name. Without explicit `aria-label` attributes, these buttons are completely unreadable to screen readers, causing significant accessibility barriers on core navigation and action elements (e.g., Back, Favorites, Edit Profile).
**Action:** When adding or reviewing icon-only buttons, always ensure an explicit `aria-label` prop is provided detailing the button's action. Consider adding linting or type-level constraints in the future to enforce `aria-label` when `variant="iconOnly"`.
