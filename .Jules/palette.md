## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2026-04-23 - Add aria-labels to icon-only buttons
**Learning:** The `Icon` component (`components/atoms/Icon`) utilizes Google Material Symbols via the `material-symbols-outlined` class and takes a `name` prop. It does NOT default to `aria-hidden="true"`, meaning parent components (like icon-only buttons) must provide accessible names (e.g., `aria-label`) to prevent screen readers from reading the ligature text. The `Button` component does NOT automatically generate `aria-label` attributes for `variant="iconOnly"` or `variant="ghost"` icon-only buttons.
**Action:** Explicitly provide `aria-label` props to `Button` components with `variant="iconOnly"` to ensure accessibility without losing visual formatting.
