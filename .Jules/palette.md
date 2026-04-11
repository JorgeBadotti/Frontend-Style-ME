## 2025-01-20 - Missing ARIA Labels on Icon-Only Buttons
**Learning:** The `Button` component allows `variant="iconOnly"` but does not automatically add ARIA labels, creating accessibility gaps where parent components omit `aria-label`.
**Action:** Always add explicit `aria-label` props to `variant="iconOnly"` buttons (e.g., in ShoppingBagScreen and ProfileScreen) to ensure screen readers can announce their purpose.

## 2025-01-20 - Missing ARIA Labels on Icon-Only Buttons
**Learning:** The `Button` component allows `variant="iconOnly"` but does not automatically add ARIA labels, creating accessibility gaps where parent components omit `aria-label`.
**Action:** Always add explicit `aria-label` props to `variant="iconOnly"` buttons (e.g., in ShoppingBagScreen and ProfileScreen) to ensure screen readers can announce their purpose.
