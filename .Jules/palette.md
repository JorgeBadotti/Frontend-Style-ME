## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-23 - Button Loading State
**Learning:** Adding a native loading state to the `Button` atom significantly improves UX by preventing double submissions and providing immediate feedback. Using `aria-busy="true"` and `disabled` state is a standard pattern that works well here.
**Action:** Use the `isLoading` prop on all form submission buttons to enhance perceived performance and prevent errors.
