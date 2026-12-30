import { test, expect } from "@playwright/test";

// Adresse commune à toutes les requêtes
const URL_API = "https://jsonplaceholder.typicode.com";

// Postman : "Get posts"
test("API-001 - récupérer tous les articles", async ({ request }) => {
  const reponse = await request.get(`${URL_API}/posts`); // envoie le GET
  expect(reponse.status()).toBe(200); // on attend que la repose soit en statut 200

  const articles = await reponse.json(); // lit la réponse JSON
  expect(articles).toHaveLength(100); // On vérifie que la liste contient 100 articles
});

// Postman : "Get one post"
test("API-002 - récupérer un article", async ({ request }) => {
  const reponse = await request.get(`${URL_API}/posts/1`);
  expect(reponse.status()).toBe(200);
  expect(await reponse.json()).toHaveProperty("id", 1); // c'est bien l'article 1
});

// Postman : "Post"
test("API-003 - créer un article", async ({ request }) => {
  // le corps de la requête, comme dans l'onglet Body de Postman
  const nouvelArticle = {
    userId: 45468,
    title:
      "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum",
  };

  const reponse = await request.post(`${URL_API}/posts`, {
    data: nouvelArticle,
  });
  expect(reponse.status()).toBe(201); // 201 = créé

  const resultat = await reponse.json();
  expect(resultat.userId).toBe(nouvelArticle.userId); // les données envoyées
  expect(resultat.title).toBe(nouvelArticle.title); // sont bien renvoyées
});
