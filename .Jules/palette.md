## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2025-02-13 - Blurred Top Action Bar Pattern
**Learning:** The app uses a consistent pattern of blurred top action bars (`.topActionBar`) with icon-only buttons. These buttons consistently lack accessibility labels and sometimes lack functionality (onClick).
**Action:** Audit all `.topActionBar` implementations to ensure buttons are functional and accessible.
