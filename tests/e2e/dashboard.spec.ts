import { test, expect } from "@playwright/test";

test.describe("Dashboard", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/dashboard");
  });

  test("should load the dashboard page", async ({ page }) => {
    await expect(page).toHaveTitle(/Trend Engine/);
  });

  test("should display the trending today header", async ({ page }) => {
    await expect(
      page.locator("h1", { hasText: /Trending Today/i })
    ).toBeVisible();
  });

  test("should navigate to trends page", async ({ page }) => {
    await page.click('a[href="/dashboard/trends"]');
    await expect(page).toHaveURL(/\/dashboard\/trends/);
  });

  test("should display navigation sidebar", async ({ page }) => {
    await expect(page.locator("aside")).toBeVisible();
  });
});

test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/dashboard");
  });

  test("should have working sidebar links", async ({ page }) => {
    const links = [
      { href: "/dashboard", label: "Overview" },
      { href: "/dashboard/trends", label: "Trends" },
      { href: "/dashboard/audience", label: "Audience" },
      { href: "/dashboard/competitors", label: "Competitors" },
      { href: "/dashboard/reports", label: "Reports" },
    ];

    for (const link of links) {
      const locator = page.locator(`a:has-text("${link.label}")`);
      await expect(locator).toBeVisible();
    }
  });
});
