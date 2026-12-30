---
"@acdh-oeaw/color-schemes": minor
---

follow system preference without attribute

**breaking changes**

- the attribute is only set when a user has chosen "light" or "dark". without it, styles should
  follow the system preference with `color-scheme: light dark`, `light-dark()`, or a media query.
- the default attribute is `data-color-scheme`, and the default storage key is `color-scheme`.
  `createColorSchemeScript` accepts the attribute name (`data-color-scheme`) instead of the
  `dataset` key (`colorScheme`), and both arguments are optional.
- `get()` returns, and `set()` accepts "system", "light", or "dark". the `ColorSchemeState` type is
  removed.
- subscribers are no longer notified when the system preference changes.

**fixes**

- colors no longer animate when changing color scheme.
- changing color scheme works when access to `localStorage` is blocked.
- clearing `localStorage` in a different tab resets the color scheme.
