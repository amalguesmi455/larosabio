# La Rosa Bio

Page produit Angular standalone et API Express/Mongoose.

## Démarrage

1. Utiliser Node.js 20.19+ (ou 22.12+).
2. Installer les dépendances avec `npm install`.
3. Copier `.env.example` vers `.env`, renseigner `MONGODB_URI` et un `ADMIN_PASSWORD` privé.
4. Lancer `npm start` : Angular tourne sur `http://localhost:4201` et l’API sur `http://localhost:3000`.
5. Ouvrir `/admin` pour accéder à la gestion des commandes.

Les prix sont stockés en millimes (1 TND = 1000 millimes). Les offres reçues sont initialisées à 29 DT et 75 DT ; les autres prix se configurent depuis `/admin`. La livraison est configurée à 6 DT via `DELIVERY_FEE_MILLIMES`. Le serveur recalcule sous-total, livraison et total depuis MongoDB à chaque devis et à chaque commande. Tant qu’un produit n’a pas de prix, l’API refuse sa commande. Les champs `[X]` sont des emplacements à remplacer par les données produit validées.

Les sessions d’administration sont des jetons aléatoires gardés en mémoire pour huit heures. L’admin gère les commandes, les statuts, les noms, descriptions, prix et la visibilité des produits. Le formulaire de commande est limité à quatre requêtes par adresse IP toutes les quinze minutes ; la connexion admin à cinq. En production, servir l’application derrière HTTPS et configurer un gestionnaire de secrets.

## Compilation

- `npm run build` compile l’application Angular.
- `npm run build:server` vérifie la syntaxe de l’API.
- `npm run build:all` lance les deux vérifications.
# larosabio
