## 2024-05-22 - Icon-Only Button Accessibility Pattern
**Learning:** The application heavily relies on icon-only buttons (e.g., password toggle, close buttons) which consistently lack accessible names, making critical interactions inaccessible to screen reader users.
**Action:** Systematically audit all `Icon` usages within `button` elements and ensure they have `aria-label` or `aria-labelledby`. Consider creating an `IconButton` component that enforces `aria-label` prop.
## 2024-11-20 - Fix Material Symbols Screen Reader Ligature Reading
**Learning:** Google Material Symbols use ligatures (e.g. `<span>search</span>`). Without an explicit `aria-hidden="true"`, screen readers will audibly read out the ligature text ("search") for every icon, causing severe noise for decorative icons and redundant reading for icons next to text.
**Action:** When using Material Symbols ligature icons, always include `aria-hidden="true"` on the parent span by default.
