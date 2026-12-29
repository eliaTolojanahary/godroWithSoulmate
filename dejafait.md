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

## Sprint 4 (27/12) : service vente ✅

- `models/Vente.ts` : la forme d'une vente (`Vente`), et la même avec les noms du produit et du lieu (`VenteDetail`).
- `utils/date.ts` : `aujourdhui()` donne la date du téléphone (AAAA-MM-JJ).
- `services/vente.ts` :
  - `calculerVente()` : quantité × prix.
  - `insertVente()` : enregistre une vente à la date du jour.
  - `getVentesDuJour()` : relit les ventes du jour.

Le prix est recopié dans la vente : si le prix change, les anciennes ventes restent justes.

## Sprint 5 (28/12) : écran Vente, une ligne ✅

`VentePage.vue` contient maintenant le formulaire :

- On choisit le lieu, le produit et la quantité.
- Le prix et le total se calculent seuls.
- Le bouton Valider est gris si le formulaire est mal rempli.
- Après Valider, le message « Vente enregistrée » s'affiche.

Les champs restent remplis après la validation : les vider est prévu au sprint 6.

## Sprint 6 (29/12) : écran Vente, plusieurs lignes ✅

On peut maintenant vendre plusieurs produits en une seule fois :

- « Ajouter un produit » ajoute une ligne, « Retirer » l'enlève.
- Chaque ligne a son prix et son total, et le total général est en bas.
- Valider enregistre une ligne dans `vente` par produit.
- Après Valider, le formulaire se vide, mais le lieu reste choisi.

Dans le code :

- `models/Vente.ts` : `LigneVente`, un produit et une quantité.
- `services/vente.ts` : `insertVentes()` remplace `insertVente()`. C'est tout ou rien : si une ligne échoue, aucune n'est enregistrée.
- `VentePage.vue` : les lignes sont rangées dans une liste, `lignes`.

## Sprint 7 (30/12) : écran Vente, ventes du jour ✅

Sous le formulaire, `VentePage.vue` affiche maintenant :

- La liste des ventes du jour, la plus récente en haut.
- Le total du jour.
- « Aucune vente aujourd'hui » s'il n'y en a pas.

La liste se recharge quand on ouvre l'onglet, avec `onIonViewWillEnter()`, et après chaque validation.

## Sprint 8 (31/12) : service dépense ✅

- `models/Depense.ts` : la forme d'une dépense (`Depense`).
- `services/depense.ts` :
  - `insertDepense()` : vérifie la date, le libellé et le montant, puis enregistre la dépense.
  - `getDepensesDuMois()` : relit les dépenses d'un mois, la plus récente en haut.

La date est choisie par l'utilisateur, car on peut noter un achat fait un autre jour.
On reste par mois, pas par semaine : on achète environ 2 fois par mois, et le bénéfice se calcule par mois.

Il n'y a pas encore d'écran : le formulaire arrive au sprint 9.

## Sprint 9 (01/01) : écran Dépense ✅

`DepensePage.vue` contient maintenant :

- Le formulaire : date (aujourd'hui au départ), libellé et montant.
- La liste des dépenses du mois en cours, la plus récente en haut.
- Le total du mois.

Le bouton Valider est gris si le formulaire est mal rempli.
Après Valider, le libellé et le montant se vident, mais la date reste, pour saisir plusieurs achats du même jour.
Une dépense d'un autre mois est enregistrée, mais n'apparaît pas dans la liste.

## Sprint 10 (02/01) : service bénéfice ✅

- `models/Bilan.ts` : les trois totaux d'un mois (ventes, dépenses, bénéfice).
- `services/bilan.ts` : `getBenefice(mois)` additionne les ventes et les dépenses du mois, puis fait la soustraction.

Le bénéfice peut être négatif, si on a plus acheté que vendu dans le mois.
Un mois sans vente ni dépense donne 0.

Le service s'appelle `bilan.ts`, et non `stat.ts` comme prévu au départ.

Il n'y a pas encore d'écran : l'Accueil affiche ces totaux au sprint 11.

## Sprint 11 (03/01) : écran Accueil ✅

`AccueilPage.vue` affiche maintenant, pour un mois :

- Le total des ventes et le total des dépenses.
- Le bénéfice, en vert, ou en rouge s'il est négatif.

Les boutons `<` et `>` changent de mois. On ne peut pas aller après le mois en cours.
Les totaux se rechargent quand on ouvre l'onglet et quand on change de mois.

Dans `utils/date.ts` :

- `decalerMois()` : donne le mois d'avant ou d'après.
- `nomMois()` : écrit le mois en français, par exemple « décembre 2026 ».

**La version simple est finie** : on peut vendre, dépenser et voir le bénéfice.
