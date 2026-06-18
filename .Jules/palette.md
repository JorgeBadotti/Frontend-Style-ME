## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.

## 2024-05-23 - Interactive Elements in Non-Interactive Containers
**Learning:** Top-level UI overlays (like action bars over images) often use `pointer-events: none` on the container to let clicks pass through to the background. However, this mistakenly disables the nested buttons inside the overlay. Additionally, top-bar icon-only navigation buttons frequently lack `onClick` handlers (e.g., `navigate(-1)`) and `aria-label`s.
**Action:** Always explicitly apply `pointer-events: auto` (or `pointer-events-auto` class) to interactive children nested inside `pointer-events: none` containers. Ensure these buttons have both `aria-label`s and functional `onClick` handlers.
