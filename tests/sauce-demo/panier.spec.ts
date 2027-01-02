// test : déclare un test ; expect : vérifie un résultat ;
// Page : le type TypeScript d'un onglet de navigateur
import { test, expect, type Page } from "@playwright/test";

// Fonction réutilisable : se connecter avec le compte reçu en paramètre
async function seConnecter(page: Page, utilisateur: string) {
  await page.goto("https://www.saucedemo.com"); // ouvre le site
  await page.getByTestId("username").fill(utilisateur); // saisit le nom d'utilisateur
  await page.getByTestId("password").fill("secret_sauce"); // saisit le mot de passe
  await page.getByTestId("login-button").click(); // clique sur Login
}

// Fonction réutilisable : ajouter le sac à dos puis le retirer
async function ajouterPuisRetirerProduit(page: Page) {
  // ajoute le produit au panier
  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  // vérifie que l'ajout a fonctionné : la pastille affiche 1
  await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
  // clique sur Remove
  await page.getByTestId("remove-sauce-labs-backpack").click();
  // vérifie que la pastille a disparu : le panier est vide
  await expect(page.getByTestId("shopping-cart-badge")).toBeHidden();
}

// Groupe des tests du compte normal
test.describe("Panier avec standard_user", () => {
  // Exécuté avant chaque test du groupe (la précondition)
  test.beforeEach(async ({ page }) => {
    await seConnecter(page, "standard_user");
  });

  test("TC-010 - ajouter un produit au panier", async ({ page }) => {
    await page.getByTestId("add-to-cart-sauce-labs-backpack").click(); // action
    await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1"); // résultat attendu
  });

  test("TC-011 - Retirer un produit du panier depuis la liste des produits", async ({
    page,
  }) => {
    await ajouterPuisRetirerProduit(page);
  });
});

// Groupe consacré au bug connu
test.describe("Anomalie connue avec problem_user", () => {
  test("TC-013 - Retirer un produit du panier depuis la liste des produits avec l'utilisateur problem_user (bug KAN-4)", async ({
    page,
  }) => {
    test.fail();
    await seConnecter(page, "problem_user");
    await ajouterPuisRetirerProduit(page);
  });
});
