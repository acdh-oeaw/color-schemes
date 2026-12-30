export type ColorScheme = "system" | "light" | "dark";

export interface ColorSchemeStore {
	apply: (document?: Document) => void;
	get: () => ColorScheme;
	set: (colorScheme: ColorScheme) => void;
	subscribe: (listener: () => void) => () => void;
}

declare global {
	interface Window {
		__colorScheme: ColorSchemeStore;
	}
}

/**
 * Inlined into the document with `String()`, so it must only use its parameters and browser globals.
 */
export function createColorSchemeScript(
	attribute: string = "data-color-scheme",
	storageKey: string = "color-scheme",
): void {
	/** Also holds a choice which could not be stored, because access to `localStorage` is blocked. */
	let state: ColorScheme = "system";

	const listeners = new Set<() => void>();

	function read() {
		try {
			const value = localStorage.getItem(storageKey);

			state = value === "light" || value === "dark" ? value : "system";
		} catch {
			/** noop */
		}
	}

	function apply(document: Document = window.document) {
		if (state === "system") {
			document.documentElement.removeAttribute(attribute);
		} else {
			document.documentElement.setAttribute(attribute, state);
		}
	}

	function update() {
		/** Keeps elements with color transitions from animating while the color scheme changes. */
		const element = document.createElement("style");
		element.textContent = "*, *::before, *::after { transition: none !important; }";
		document.head.append(element);

		apply();

		/** Applies the new color scheme while transitions are still disabled. */
		getComputedStyle(document.documentElement).getPropertyValue("color-scheme");

		requestAnimationFrame(() => {
			element.remove();
		});

		for (const listener of listeners) {
			listener();
		}
	}

	function get() {
		return state;
	}

	function set(colorScheme: ColorScheme) {
		state = colorScheme;

		try {
			if (colorScheme === "system") {
				localStorage.removeItem(storageKey);
			} else {
				localStorage.setItem(storageKey, colorScheme);
			}
		} catch {
			/** noop */
		}

		update();
	}

	function subscribe(listener: () => void) {
		listeners.add(listener);

		return () => {
			listeners.delete(listener);
		};
	}

	window.addEventListener("storage", (event) => {
		/** The key is `null` when the whole storage was cleared. */
		if (event.key === storageKey || event.key === null) {
			read();
			update();
		}
	});

	read();
	apply();

	window.__colorScheme = { apply, get, set, subscribe };
}
