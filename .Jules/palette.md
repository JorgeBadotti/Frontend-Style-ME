## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-23 - Interactive Elements inside pointer-events: none Containers
**Learning:** Found cases where interactive elements (buttons) are nested inside containers with `pointer-events: none` (like blurred action bars). Removing `pointer-events: none` from the container might change the intended visual interaction model.
**Action:** Always verify if a container has `pointer-events: none`. If so, explicitly apply `pointer-events-auto` (or `style={{ pointerEvents: 'auto' }}`) directly to the nested interactive elements to make them clickable while preserving the container's visual state.
