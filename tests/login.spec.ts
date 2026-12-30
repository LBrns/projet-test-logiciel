import { test, expect } from "@playwright/test";

// Cas passant : les identifiants sont bons
test("TC-001 - connexion avec un utilisateur valide", async ({ page }) => {
  await page.goto("https://www.saucedemo.com"); // ouvre le site
  await page.getByTestId("username").fill("standard_user");
  await page.getByTestId("password").fill("secret_sauce");
  await page.getByTestId("login-button").click();
  // l'adresse doit contenir "inventory" : on est sur la page des produits
  await expect(page).toHaveURL(/inventory/);
});

// Cas non passant : l'utilisateur n'existe pas
test("TC-003 - connexion avec un nom d'utilisateur invalide", async ({
  page,
}) => {
  await page.goto("https://www.saucedemo.com");
  await page.getByTestId("username").fill("JohnDoe"); // compte inexistant
  await page.getByTestId("password").fill("secret_sauce");
  await page.getByTestId("login-button").click();
  // le message d'erreur doit contenir ce texte
  await expect(page.getByTestId("error")).toContainText("do not match");
});
