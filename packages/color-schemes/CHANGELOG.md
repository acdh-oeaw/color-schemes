# @acdh-oeaw/color-schemes

## 0.2.1

### Patch Changes

- [#13](https://github.com/acdh-oeaw/color-schemes/pull/13)
  [`d8c3421`](https://github.com/acdh-oeaw/color-schemes/commit/d8c3421f5513119ebb6f1288089cb8d9ffa10b89)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - include readme in published package

## 0.2.0

### Minor Changes

- [#10](https://github.com/acdh-oeaw/color-schemes/pull/10)
  [`067e268`](https://github.com/acdh-oeaw/color-schemes/commit/067e26886d7b9b64fa2644213157ca61371721d7)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - follow system preference without
  attribute

  **breaking changes**

  - the attribute is only set when a user has chosen "light" or "dark". without it, styles should
    follow the system preference with `color-scheme: light dark`, `light-dark()`, or a media query.
  - the default attribute is `data-color-scheme`, and the default storage key is `color-scheme`.
    `createColorSchemeScript` accepts the attribute name (`data-color-scheme`) instead of the
    `dataset` key (`colorScheme`), and both arguments are optional.
  - `get()` returns, and `set()` accepts "system", "light", or "dark". the `ColorSchemeState` type
    is removed.
  - subscribers are no longer notified when the system preference changes.

  **fixes**

  - colors no longer animate when changing color scheme.
  - changing color scheme works when access to `localStorage` is blocked.
  - clearing `localStorage` in a different tab resets the color scheme.

## 0.1.0

### Minor Changes

- [#5](https://github.com/acdh-oeaw/color-schemes/pull/5)
  [`52b3288`](https://github.com/acdh-oeaw/color-schemes/commit/52b3288831a5709a45fd964f85bf984c49b6d543)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - add iife build for scripts

## 0.0.3

### Patch Changes

- [#2](https://github.com/acdh-oeaw/color-schemes/pull/2)
  [`090d136`](https://github.com/acdh-oeaw/color-schemes/commit/090d1369830b236ea0c5b72f3a134252a0606e8e)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - allow specifying document

## 0.0.2

### Patch Changes

- [`1ff88bf`](https://github.com/acdh-oeaw/color-schemes/commit/1ff88bf21578da17aa2af3043ee40bb1da5c4051)
  Thanks [@stefanprobst](https://github.com/stefanprobst)! - add color-scheme store
