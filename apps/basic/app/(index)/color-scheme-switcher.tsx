"use client";

import type { ColorScheme } from "@acdh-oeaw/color-schemes";
import { type ReactNode, useSyncExternalStore } from "react";

const colorSchemes: Array<ColorScheme> = ["system", "light", "dark"];

function subscribe(listener: () => void): () => void {
	return window.__colorScheme.subscribe(listener);
}

function getSnapshot(): ColorScheme {
	return window.__colorScheme.get();
}

function getServerSnapshot(): null {
	return null;
}

export function ColorSchemeSwitcher(): ReactNode {
	const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

	return (
		<fieldset disabled={current == null}>
			<legend>Color scheme</legend>
			{colorSchemes.map((colorScheme) => {
				return (
					<label key={colorScheme}>
						<input
							checked={colorScheme === current}
							name="color-scheme"
							onChange={() => {
								window.__colorScheme.set(colorScheme);
							}}
							type="radio"
							value={colorScheme}
						/>
						{colorScheme}
					</label>
				);
			})}
		</fieldset>
	);
}
