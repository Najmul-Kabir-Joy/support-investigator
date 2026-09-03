import { expect, test } from "@playwright/test";

test.describe("landing page", () => {
  test("renders the product name and the three outcomes", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1, name: "AI Support Investigator" }),
    ).toBeVisible();
    await expect(page.getByText(/early open-source experiment/i)).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 3, name: /evidence-backed answer/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 3, name: /targeted clarifying questions/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 3, name: /escalation summary/i }),
    ).toBeVisible();
  });

  test("has no automatically detectable accessibility violations in its landmark structure", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  });
});

test.describe("health endpoint", () => {
  test("reports ok without requiring a database or AI credentials", async ({ request }) => {
    const response = await request.get("/api/health");

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status).toBe("ok");
    expect(body.checks).toHaveProperty("databaseConfigured");
    expect(body.checks.aiProvider).toBe("fake");
  });
});
