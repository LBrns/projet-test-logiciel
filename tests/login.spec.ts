import { test, expect } from "@playwright/test";

test("TC01 - connexion avec un utilisateur valide", async ({ page }) => {
  // 1. Ouvrir le site
  await page.goto("https://www.saucedemo.com");

  // 2. Se connecter
  await page.getByTestId("username").fill("standard_user");
  await page.getByTestId("password").fill("secret_sauce");
  await page.getByTestId("login-button").click();

  // 3. Vérifier qu'on arrive sur la page des produits
  await expect(page).toHaveURL(/inventory/);
});

test("TC02 - connexion avec des identifiants invalides", async ({ page }) => {
  // 1. Ouvrir le site
  await page.goto("https://www.saucedemo.com");

  // 2. Se connecter avec des identifiants incorrects
  await page.getByTestId("username").fill("JohnDoe");
  await page.getByTestId("password").fill("secret_sauce");
  await page.getByTestId("login-button").click();

  // 3. Vérifier que le message d'erreur s'affiche
  await expect(page.getByTestId("error")).toContainText("do not match");
});
