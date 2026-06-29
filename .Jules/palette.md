## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-06-29 - Interactive Elements in Pointer-Events: None Containers
**Learning:** The application uses `pointer-events: none` on overlay containers (like top action bars) to allow clicks to pass through to underlying content, but this disables interactivity for the buttons inside them. Removing `pointer-events: none` from the container is incorrect as it blocks underlying UI.
**Action:** When adding or fixing interactive elements (like icon-only navigation buttons) inside these overlay containers, explicitly apply `pointer-events-auto` (or `style={{ pointerEvents: 'auto' }}`) directly to the nested interactive elements to restore their functionality while preserving the container's passthrough behavior.
