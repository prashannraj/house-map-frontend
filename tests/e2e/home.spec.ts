import { test, expect } from "@playwright/test";

test("localized home renders", async ({ page }) => {
  await page.goto("/ne");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("जनकपुर");
});
