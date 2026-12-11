import { defineConfig } from "tsdown";

export default defineConfig([
	{
		attw: {
			/** The IIFE script is untyped on purpose. */
			excludeEntrypoints: ["./script"],
			level: "error",
		},
		clean: true,
		dts: true,
		entry: "./src/index.ts",
		format: ["esm"],
		minify: false,
		sourcemap: true,
		treeshake: true,
		tsconfig: "./tsconfig.build.json",
	},
	{
		clean: true,
		entry: "./src/script.ts",
		format: ["iife"],
		minify: true,
		sourcemap: true,
		treeshake: true,
		tsconfig: "./tsconfig.build.json",
	},
]);
