## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-23 - Layered Action Bar Interaction Accessibility
**Learning:** Top-bar icon-only navigation buttons in transparent layered containers (using `pointer-events: none`) frequently lack explicit `pointer-events: auto` overrides, functional `onClick` navigation handlers, and `aria-label` attributes, rendering them entirely unusable by both mouse and screen reader users.
**Action:** When inspecting transparent action bars or layered UI elements, explicitly verify and add `pointer-events: auto`, valid `onClick` routing logic, and descriptive `aria-label` attributes to nested interactive buttons without modifying the parent's pointer-event state.
