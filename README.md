# Projet de test logiciel

Projet personnel de test sur deux applications de démonstration :
**SauceDemo** (tests fonctionnels) et **JSONPlaceholder** (tests d'API).

## En Résumé

- **Site marchand (SauceDemo)** : 17 cas de test manuels sur la connexion, les produits, le panier, la commande et la déconnexion. Une anomalie trouvée.
- **API (JSONPlaceholder)** : 3 requêtes testées avec Postman, pour vérifier la lecture et la création de données.
- **Automatisation** : 8 tests Playwright (connexion, panier, API), relancés automatiquement à chaque modification du code.

**Documents lisibles sans connaissances techniques :**

- [Plan de test (saucedemo)](sauce-demo/Plan%20de%20test%20sauceDemo.com.pdf)
- [Cas de test (saucedemo)](sauce-demo/Cas%20de%20tests%20et%20exécution%20SauceDemo.com%20-%20Feuille%201.pdf)
- [Organisation des tests et suivi des anomalies dans Jira (saucedemo)](sauce-demo/Jira%20Saucedemo.pdf)
- [Rapport de synthèse (saucedemo)](sauce-demo/Rapport%20de%20synthèse%20tests%20SauceDemo.com.pdf)
- [Tests de l'API (jsonplaceholder)](api-jsonplaceholder/Postman%20test%20de%20l'API%20jsonplaceholder.typicode.com.pdf)

## Outils

Playwright (TypeScript), Postman, Jira, Git, GitHub Actions

## Contenu

- [Sauce Demo : plan, cas de test, Jira, synthèse](sauce-demo/)
- [JSONPlaceholder : tests d'API avec Postman](api-jsonplaceholder/)
- [Tests automatisés Playwright](tests/)

## Résultats des tests manuels

17 cas de test : 16 réussis, 1 en échec (avec le compte `problem_user`).

## Tests automatisés

| Domaine         | Tests                      |
| --------------- | -------------------------- |
| Connexion       | TC-001, TC-003             |
| Panier          | TC-010, TC-011, TC-013     |
| Anomalie connue | TC-013 avec `problem_user` |
| API             | API-001, API-002, API-003  |

## Anomalie détectée

Avec `problem_user`, le bouton **Remove** ne retire pas le produit du panier.
Le test correspondant est marqué comme échec attendu (`test.fail()`). Le résultat du test apparaît donc comme réussi car on s'attend à un échec.

## Installation

Prérequis : Node.js (version LTS) et Git.

```bash
git clone https://github.com/LBrns/projet-test-logiciel.git
cd projet-test-logiciel
npm ci
npx playwright install chromium
```

## Lancer les tests

```bash
# Tous les tests
npx playwright test --project=chromium

# Avec le navigateur visible
npx playwright test --project=chromium --headed

# Afficher le rapport HTML
npx playwright show-report
```

## Intégration continue

Les tests sont lancés à chaque push sur `main` avec GitHub Actions.
Le rapport est téléchargeable dans les _Artifacts_ de chaque exécution.
