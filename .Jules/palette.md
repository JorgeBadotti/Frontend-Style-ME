## 2024-10-24 - Add ARIA labels to icon-only buttons
**Learning:** The `Button` component with `variant="iconOnly"` or `variant="ghost"` does not automatically generate accessible names. Icon-only buttons without `aria-label` are completely invisible to screen readers, creating a significant accessibility barrier.
**Action:** Explicitly provide `aria-label` attributes on all icon-only `Button` instances to ensure proper screen reader support.
