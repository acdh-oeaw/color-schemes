import { expect, type Page, test } from "@playwright/test";

const attribute = "data-color-scheme";
const storageKey = "color-scheme";
const backgrounds = { light: "rgb(255, 255, 255)", dark: "rgb(0, 0, 0)" };

function getRadio(page: Page, name: "system" | "light" | "dark") {
	return page.getByRole("radio", { name });
}

for (const colorScheme of ["light", "dark"] as const) {
	const other = colorScheme === "light" ? "dark" : "light";

	test.describe(`with ${colorScheme} system preference`, () => {
		test.use({ colorScheme });

		test("should follow system preference without attribute", async ({ page }) => {
			await page.goto("/");

			await expect(getRadio(page, "system")).toBeChecked();
			await expect(page.locator("html")).not.toHaveAttribute(attribute);
			await expect(page.locator("html")).toHaveCSS("background-color", backgrounds[colorScheme]);
		});

		test("should override system preference, and go back to it", async ({ page }) => {
			await page.goto("/");

			await getRadio(page, other).check();
			await expect(page.locator("html")).toHaveAttribute(attribute, other);
			await expect(page.locator("html")).toHaveCSS("background-color", backgrounds[other]);

			await page.reload();
			await expect(getRadio(page, other)).toBeChecked();
			await expect(page.locator("html")).toHaveAttribute(attribute, other);

			await getRadio(page, "system").check();
			await expect(page.locator("html")).not.toHaveAttribute(attribute);
			await expect(page.locator("html")).toHaveCSS("background-color", backgrounds[colorScheme]);
			expect(await page.evaluate((key) => localStorage.getItem(key), storageKey)).toBeNull();
		});
	});
}

test.describe("color scheme store", () => {
	test.use({ colorScheme: "light" });

	test("should ignore invalid stored values", async ({ page }) => {
		await page.addInitScript((key) => {
			localStorage.setItem(key, "invalid");
		}, storageKey);
		await page.goto("/");

		await expect(getRadio(page, "system")).toBeChecked();
		await expect(page.locator("html")).not.toHaveAttribute(attribute);
	});

	test("should not animate colors", async ({ page }) => {
		await page.goto("/");
		await expect(getRadio(page, "system")).toBeChecked();

		const transitions = await page.evaluate(async () => {
			let count = 0;
			document.addEventListener("transitionrun", () => {
				count++;
			});
			window.__colorScheme.set("dark");
			/** Transitions would start in one of the next frames. */
			await new Promise((resolve) => {
				setTimeout(resolve, 200);
			});
			return count;
		});

		expect(transitions).toBe(0);
		await expect(page.getByRole("heading")).toHaveCSS("color", "rgb(255, 255, 255)");
	});

	test("should sync between tabs", async ({ context, page }) => {
		await page.goto("/");
		const otherPage = await context.newPage();
		await otherPage.goto("/");
		await expect(getRadio(otherPage, "system")).toBeChecked();

		await getRadio(page, "dark").check();
		await expect(getRadio(otherPage, "dark")).toBeChecked();
		await expect(otherPage.locator("html")).toHaveAttribute(attribute, "dark");

		await page.evaluate(() => {
			localStorage.clear();
		});
		await expect(getRadio(otherPage, "system")).toBeChecked();
		await expect(otherPage.locator("html")).not.toHaveAttribute(attribute);
	});

	test("should work when access to `localStorage` is blocked", async ({ page }) => {
		await page.addInitScript(() => {
			Object.defineProperty(window, "localStorage", {
				get() {
					throw new DOMException("The operation is insecure.", "SecurityError");
				},
			});
		});
		await page.goto("/");

		await getRadio(page, "dark").check();
		await expect(getRadio(page, "dark")).toBeChecked();
		await expect(page.locator("html")).toHaveAttribute(attribute, "dark");
	});

	test("should apply to a different document", async ({ page }) => {
		await page.goto("/");
		await getRadio(page, "dark").check();

		const value = await page.evaluate((attribute) => {
			const other = document.implementation.createHTMLDocument();
			window.__colorScheme.apply(other);
			return other.documentElement.getAttribute(attribute);
		}, attribute);

		expect(value).toBe("dark");
	});
});
