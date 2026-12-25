# Sprints

Le travail de `conception-gestion-gouter.md` est découpé en 21 sprints, **1 sprint = 1 jour**.
Les dates sont indicatives : si un sprint prend plus de temps, les suivants se décalent.

| Sprint | Date | Thème | État |
|---|---|---|---|
| 1 | 24/12 | Initialisation et environnement | ✅ Fait |
| 2 | 25/12 | Navigation : les 3 onglets | 🔄 En cours |
| 3 | 26/12 | Services produit et lieu | ⬜ |
| 4 | 27/12 | Service vente | ⬜ |
| 5 | 28/12 | Écran Vente : une ligne | ⬜ |
| 6 | 29/12 | Écran Vente : plusieurs lignes | ⬜ |
| 7 | 30/12 | Écran Vente : ventes du jour | ⬜ |
| 8 | 31/12 | Service dépense | ⬜ |
| 9 | 01/01 | Écran Dépense | ⬜ |
| 10 | 02/01 | Service bénéfice | ⬜ |
| 11 | 03/01 | Écran Accueil | ⬜ |
| 12 | 04/01 | Export des données | ⬜ |
| 13 | 05/01 | Import des données | ⬜ |
| 14 | 06/01 | Paramètres : produits et prix | ⬜ |
| 15 | 07/01 | Paramètres : lieux | ⬜ |
| 16 | 08/01 | Trosa (dettes) | ⬜ |
| 17 | 09/01 | Production et stock | ⬜ |
| 18 | 10/01 | Matières premières | ⬜ |
| 19 | 11/01 | Finitions et vérification hors ligne | ⬜ |
| 20 | 12/01 | APK avec Android Studio | ⬜ |
| 21 | 13/01 | Test final | ⬜ |

Sprints 1 à 13 : version simple (Partie A). Sprints 14 à 18 : améliorations (Partie C).
Sprints 20 et 21 : installation sur le téléphone (Partie B).

---

## Sprint 1 : initialisation et environnement ✅

- [x] Créer le projet Ionic Vue dans `gestion-gouter/`.
- [x] Installer `@capacitor-community/sqlite` et `@capacitor/android`.
- [x] Faire marcher SQLite dans le navigateur avec `jeep-sqlite`.
- [x] `database.ts` : `ouvrirBase()`, `getDb()`, `sauvegarder()`, création des tables et données de départ.

## Sprint 2 : navigation, les 3 onglets

- [ ] Renommer `Tab1Page`, `Tab2Page`, `Tab3Page` en `AccueilPage`, `VentePage`, `DepensePage`.
- [ ] Mettre à jour `router/index.ts` et `TabsPage.vue` (noms et icônes des onglets).
- [ ] Supprimer `ExploreContainer.vue`.

**Fini quand** : les 3 onglets s'affichent avec leur nom dans le navigateur.

## Sprint 3 : services produit et lieu

- [ ] `produit.ts` : `getAllProduits()`, `getProduitById()`.
- [ ] `lieu.ts` : `getAllLieux()`.

**Fini quand** : la liste des produits et des lieux s'affiche (même brute) dans un écran.

## Sprint 4 : service vente

- [ ] `vente.ts` : `calculerVente()` (qtt × prix), `insertVente()`, `getVentesDuJour()`.
- [ ] Le prix du produit est recopié dans la vente.

**Fini quand** : une vente insérée à la main est bien relue par `getVentesDuJour()`.

## Sprint 5 : écran Vente, une ligne

- [ ] Choix du lieu.
- [ ] Une ligne : produit, quantité, prix automatique, total.
- [ ] Bouton Valider qui enregistre la vente.

## Sprint 6 : écran Vente, plusieurs lignes

- [ ] Bouton pour ajouter ou retirer une ligne.
- [ ] Valider enregistre une ligne dans `vente` par produit.
- [ ] Le formulaire se vide après validation.

## Sprint 7 : écran Vente, ventes du jour

- [ ] Liste des ventes du jour sous le formulaire.
- [ ] Total du jour.
- [ ] Rechargement avec `onIonViewWillEnter()`.

## Sprint 8 : service dépense

- [ ] `depense.ts` : `insertDepense()`, `getDepensesDuMois()`.

## Sprint 9 : écran Dépense

- [ ] Formulaire : date, libellé, montant, bouton Valider.
- [ ] Liste des dépenses du mois et leur total.

## Sprint 10 : service bénéfice

- [ ] `stat.ts` : `getBenefice(mois)` avec la requête de la section 6 de la conception.
- [ ] Totaux ventes et dépenses du mois.

## Sprint 11 : écran Accueil

- [ ] Total ventes, total dépenses et bénéfice du mois.
- [ ] Choix du mois (mois précédent / suivant).
- [ ] Rechargement avec `onIonViewWillEnter()` pour avoir des totaux à jour.

**Fin de la version simple** : on peut vendre, dépenser et voir le bénéfice.

## Sprint 12 : export des données

- [ ] Exporter toute la base en fichier JSON (`exportToJson` du plugin SQLite).
- [ ] Enregistrer ou partager le fichier sur le téléphone.

## Sprint 13 : import des données

- [ ] Recharger un fichier exporté (`importFromJson`).
- [ ] Vérifier qu'un export puis un import redonne les mêmes données.

## Sprint 14 : paramètres, produits et prix

- [ ] Écran Paramètres.
- [ ] Ajouter un produit, modifier son nom et son prix.
- [ ] Vérifier que les anciennes ventes gardent leur ancien prix.

## Sprint 15 : paramètres, lieux

- [ ] Ajouter, renommer un lieu.

## Sprint 16 : trosa (dettes)

- [ ] Colonnes `client` et `reste_a_payer` dans `vente` (`ALTER TABLE`, sans perdre les données).
- [ ] Saisir une vente à crédit, puis marquer le paiement.
- [ ] Liste des trosa en cours.

## Sprint 17 : production et stock

- [ ] Table `production`, bouton « Transformer ».
- [ ] Quantité disponible = total produit − total vendu.

## Sprint 18 : matières premières

- [ ] Table `matiere`, colonnes `matiere_id` et `qtt` dans `depense`.
- [ ] Choisir la matière dans l'écran Dépense.

## Sprint 19 : finitions et vérification hors ligne

- [ ] Polices, icônes et images dans le projet (aucun lien Internet).
- [ ] Aucun appel réseau (`fetch`, API).
- [ ] Messages d'erreur clairs, couleurs, nom et icône de l'application.
- [ ] Tester l'application en mode avion.

## Sprint 20 : APK avec Android Studio

- [ ] `ionic build`, `npx cap add android`, `npx cap sync android`.
- [ ] Ouvrir le dossier `android/` dans Android Studio et générer l'APK.
- [ ] Installer l'APK sur le téléphone.

Fichier obtenu : `android/app/build/outputs/apk/debug/app-debug.apk`

## Sprint 21 : test final

- [ ] Une vraie journée : ventes, dépenses, bénéfice.
- [ ] Fermer et rouvrir l'application : les données sont toujours là.
- [ ] Export puis import sur le téléphone.
- [ ] Tout marche en mode avion.
- [ ] Corriger les derniers problèmes.
