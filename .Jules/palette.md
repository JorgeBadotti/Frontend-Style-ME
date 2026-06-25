## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-06-25 - Pointer Events in Action Bars
**Learning:** Action bars often have `pointer-events: none` to allow clicks to pass through to underlying content, but nested interactive elements (like icon-only buttons) must explicitly set `pointer-events: auto` to be functional.
**Action:** When adding accessibility attributes to buttons in layered UI elements, explicitly verify and apply `pointerEvents: 'auto'` if the parent container disables pointer events.
