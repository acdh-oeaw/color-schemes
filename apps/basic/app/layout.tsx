import "@/styles/index.css";
import { createColorSchemeScript } from "@acdh-oeaw/color-schemes";
import type { ReactNode } from "react";

interface RootLayoutProps extends LayoutProps<"/"> {}

export default function RootLayout(props: Readonly<RootLayoutProps>): ReactNode {
	const { children } = props;

	const locale = "en";

	return (
		<html lang={locale} suppressHydrationWarning={true}>
			<head>
				<script
					dangerouslySetInnerHTML={{
						__html: `(${String(createColorSchemeScript)})()`,
					}}
				/>
			</head>
			<body>{children}</body>
		</html>
	);
}
