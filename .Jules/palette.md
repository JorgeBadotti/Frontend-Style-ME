## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2026-04-24 - Accessibility for Icon-only Buttons
**Learning:** Material Symbols render as ligatures, meaning screen readers will read the icon name (e.g., 'arrow_back_ios_new') if `aria-hidden` isn't used or `aria-label` is missing on the parent component.
**Action:** Always add explicit `aria-label` attributes to icon-only buttons to ensure they are announced correctly to assistive technologies.
