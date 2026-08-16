import { expect, test } from "@playwright/test";

test("core character flow is navigable", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /welcome to the furniverse/i })).toBeVisible();
  await page.getByRole("button", { name: /new fursona/i }).click();
  await expect(page.getByRole("heading", { name: /create your fursona/i })).toBeVisible();
  await page.getByLabel(/character name/i).fill("Solstice");
  await expect(page.getByRole("heading", { name: "Solstice" })).toBeVisible();
});

test("health endpoint responds", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.ok()).toBeTruthy();
  await expect(response.json()).resolves.toMatchObject({ status: "ok", service: "furniverse-web" });
});
