import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.getByTestId("username").fill("problem_user");
  await page.getByTestId("password").fill("secret_sauce");
  await page.getByTestId("login-button").click();
});

test("TC03 - ajouter un produit au panier", async ({ page }) => {
  // Précondition : utilisateur connecté (beforeEach)
  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
});

test("TC04 - ajouter un produit au panier puis le retirer", async ({
  page,
}) => {
  // Précondition : utilisateur connecté (beforeEach)
  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
  await page.getByTestId("remove-sauce-labs-backpack").click();
  await expect(page.getByTestId("shopping-cart-badge")).toBeHidden();
});
