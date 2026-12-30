import type { ReactNode } from "react";

import { ColorSchemeSwitcher } from "./color-scheme-switcher.tsx";

export default function IndexPage(): ReactNode {
	return (
		<main>
			<h1>Hello, world!</h1>
			<ColorSchemeSwitcher />
		</main>
	);
}
