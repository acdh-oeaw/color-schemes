# color schemes

script to manage dark / light mode in javascript. sets a data attribute on the root `html` element
when a user has chosen a color scheme. without the attribute, styles follow the system preference.

stores the chosen color scheme in `localstorage`. when access to `localstorage` is blocked, the
choice applies until the page is reloaded.

make sure to run the script before first paint to avoid flicker.

## how to use

the script adds a global color scheme store to `window.__colorScheme`, which exposes the following
api:

### `get()`

returns the chosen color scheme: "light", "dark", or "system" when the user has not chosen a color
scheme.

### `set(colorScheme: "system" | "light" | "dark")`

sets the color scheme. "system" means following the system preference.

### `apply(document?: Document)`

applies (or re-applies) the color scheme as data attribute on the root `html` element. re-applying
is necessary when client-side routers re-render the full document and don't re-execute inline
scripts.

### `subscribe: (listener: () => void)`

subscribes to any changes, which can be triggered by (i) the user choosing a color scheme, or (ii) a
different tab changing color scheme and writing to `localstorage`. to react to changes of the system
preference, use `matchMedia("(prefers-color-scheme: dark)")`.

## how to set up

## html

```html
<script src="https://unpkg.com/@acdh-oeaw/color-schemes/script"></script>
```

## react

add the following blocking script in `<head>`:

```tsx
import { createColorSchemeScript } from "@acdh-oeaw/color-schemes";
import type { ReactNode } from "react";

export function ColorSchemeScript(): ReactNode {
	return (
		<script
			dangerouslySetInnerHTML={{ __html: `(${String(createColorSchemeScript)})()` }}
			id="color-scheme-script"
		/>
	);
}
```

the script changes the root `html` element before hydration, so add `suppressHydrationWarning` to
it.

a color scheme toggle can use `react`'s `useSyncExternalStore` to subscribe to the color scheme
store:

```tsx
import type { ColorScheme } from "@acdh-oeaw/color-schemes";
import { useSyncExternalStore } from "react";

function subscribe(listener: () => void): () => void {
	return window.__colorScheme.subscribe(listener);
}

function getSnapshot(): ColorScheme {
	return window.__colorScheme.get();
}

/** The chosen color scheme is only known in the browser. */
function getServerSnapshot(): null {
	return null;
}

function useColorScheme(): ColorScheme | null {
	return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
```

## astro

add the following blocking script in `<head>`:

```astro
---
import { createColorSchemeScript } from "@acdh-oeaw/color-schemes";
---

<script is:inline set:html={`(${String(createColorSchemeScript)})()`} />

<!-- This is necessary when using astro's `ClientRouter`. -->
<script is:inline>
	document.addEventListener("astro:before-swap", (event) => {
		const document = event.newDocument;
		window.__colorScheme?.apply(document);
	});
</script>
```

## how to change attribute and storage key

the attribute is `data-color-scheme`, and the storage key is `color-scheme`. to use different names,
pass them to the script:

```ts
const script = `(${String(createColorSchemeScript)})("data-theme", "theme")`;
```

## how to style

follow the system preference by default, and use attribute selectors to override it. colors can be
defined with `light-dark()`:

```css
:root {
	color: light-dark(black, white);
	color-scheme: light dark;
}

[data-color-scheme="light"] {
	color-scheme: light;
}

[data-color-scheme="dark"] {
	color-scheme: dark;
}
```

with `tailwindcss`, add a `dark` variant:

```css
@custom-variant dark {
	&:where([data-color-scheme="dark"], [data-color-scheme="dark"] *) {
		@slot;
	}

	@media (prefers-color-scheme: dark) {
		&:where(:root:not([data-color-scheme]), :root:not([data-color-scheme]) *) {
			@slot;
		}
	}
}
```
