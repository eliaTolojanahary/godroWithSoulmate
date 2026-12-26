# Déjà fait

Le plan complet est dans `sprint.md`.

## Sprint 1 (24/12) : initialisation et environnement ✅

### Initialisation de Ionic

On a créé le projet Ionic + Vue dans `gestion-gouter/`.
Pour le lancer : `npm run dev`, puis ouvrir la page dans le navigateur.

### SQLite pour tester dans le navigateur

Problème : SQLite marche sur le téléphone, mais pas directement dans le navigateur.
Solution : on utilise `jeep-sqlite`, une version de SQLite qui tourne dans le navigateur.

### Comment ça marche

```
On lance l'app
   ↓
main.ts appelle ouvrirBase()
   ↓
database.ts regarde où on est :
   - navigateur → utilise jeep-sqlite
   - téléphone  → utilise le vrai SQLite
   ↓
La base est ouverte, les tables sont créées
   ↓
L'app s'affiche
   ↓
Les écrans lisent et écrivent dans la base avec getDb()
   ↓
Dans le navigateur : sauvegarder() garde les données après un rechargement
```

Le même code marche donc pour tester sur PC et, plus tard, sur le téléphone.

## Sprint 2 (25/12) : navigation, les 3 onglets ✅

On a remplacé les onglets d'exemple (Tab1, Tab2, Tab3) par les vrais :

| Onglet | Fichier | Adresse |
|---|---|---|
| Accueil | `AccueilPage.vue` | `/tabs/accueil` |
| Vente | `VentePage.vue` | `/tabs/vente` |
| Dépense | `DepensePage.vue` | `/tabs/depense` |

- `router/index.ts` : dit quelle page ouvrir pour chaque adresse. L'application s'ouvre sur Accueil.
- `TabsPage.vue` : la barre du bas, avec les noms et les icônes.
- Supprimés, car c'étaient des exemples d'Ionic : `ExploreContainer.vue`, `example.spec.ts` et `app.spec.ts`.

Les pages n'ont pour l'instant qu'un titre et un texte provisoire.

## Sprint 3 (26/12) : services produit et lieu ✅

On a séparé le code en 3 parties :

| Dossier | Rôle |
|---|---|
| `models/` | La forme des données (`Produit`, `Lieu`) |
| `services/` | Les requêtes SQL |
| `views/` | L'affichage et les clics |

Pas de controllers : il n'y a pas de serveur, c'est la page qui appelle le service.

- `services/produit.ts` : `getAllProduits()` et `getProduitById()`.
- `services/lieu.ts` : `getAllLieux()`.
- `VentePage.vue` : affiche les produits et les lieux de la base. C'est provisoire, le formulaire arrive au sprint 5.
