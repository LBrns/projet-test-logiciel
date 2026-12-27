# Projet de test logiciel

Tests manuels et automatisés sur Sauce Demo (interface) et JSONPlaceholder (API).

## Outils

Playwright (TypeScript), Postman, Jira

## Tests automatisés

- TC01 : connexion avec un utilisateur valide
- TC02 : connexion avec des identifiants invalides
- TC03 : ajout d'un produit au panier
- TC04 : ajout puis retrait d'un produit

## Anomalie détectée

Avec `problem_user`, le test TC04 échoue (voir docs/rapport-bug-001.md).

## Lancer les tests

    npm ci
    npx playwright install
    npx playwright test --project=chromium
