import { expect, test } from "@playwright/test";

test("core character flow is navigable", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /welcome to the furniverse/i })).toBeVisible();
  await page.getByRole("button", { name: /new fursona/i }).click();
  await expect(page.getByRole("heading", { name: /create your fursona/i })).toBeVisible();
  await page.getByLabel(/character name/i).fill("Solstice");
  await expect(page.getByRole("heading", { name: "Solstice" })).toBeVisible();
});

test("the fursona quiz runs from the hub to a result", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /find your species/i }).click();
  await expect(page.getByRole("heading", { name: /what kind of furry are you\?/i })).toBeVisible();
  await page.getByRole("button", { name: /start the quiz/i }).click();
  for (let question = 1; question <= 7; question += 1) {
    await expect(page.getByText(`Question ${question} of 7`)).toBeVisible();
    await page.getByRole("group").getByRole("button").first().click();
  }
  await expect(page.getByRole("heading", { name: "The Wolf" })).toBeVisible();
  await expect(page.getByLabel("Pack Energy: 5 / 5")).toBeVisible();
  await expect(page.getByLabel("The Wolf: 7 / 7")).toBeVisible();
  await page.getByRole("button", { name: /take it again/i }).click();
  await expect(page.getByText("Question 1 of 7")).toBeVisible();
});

test("health endpoint responds", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.ok()).toBeTruthy();
  await expect(response.json()).resolves.toMatchObject({ status: "ok", service: "furniverse-web" });
});
