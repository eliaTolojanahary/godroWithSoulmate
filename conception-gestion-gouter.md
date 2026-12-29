# Gestion de goûter (godrogodro et mofo mangahazo)

## 1. But

Une application de téléphone pour suivre :

- les **ventes** de chaque jour ;
- les **dépenses** (achats environ 2 fois par mois) ;
- le **bénéfice** = ventes − dépenses.

Elle marche **partout, sans connexion** : pas de serveur, pas de Node.js dans l'application.

## 2. Comment ça marche

```
Écran (Ionic) → Service → Plugin SQLite → Fichier de données
              tout est dans le téléphone
```

| Élément | Rôle |
|---|---|
| Ionic Vue | Les écrans, boutons et formulaires |
| SQLite | Le « cahier » où tout est enregistré |
| `@capacitor-community/sqlite` | Permet à Ionic d'écrire et de lire dans SQLite |
| Capacitor | Transforme le projet en application Android (APK) |
| Node.js | Seulement sur le PC, pour installer et compiler |

Règles pour rester hors ligne :

1. Aucun appel à une API (`localhost:3000`, `fetch`, `HttpClient`).
2. Polices, icônes et images dans le projet, pas sur un lien Internet.
3. Pas de compte ni de connexion en ligne.

---

# Partie A : version simple (à faire d'abord)

## 3. Tables

```sql
CREATE TABLE IF NOT EXISTS produit (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  nom           TEXT NOT NULL,
  prix_unitaire INTEGER NOT NULL          -- en ariary
);

CREATE TABLE IF NOT EXISTS lieu (
  id  INTEGER PRIMARY KEY AUTOINCREMENT,
  nom TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS vente (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  date          TEXT NOT NULL,            -- AAAA-MM-JJ
  produit_id    INTEGER NOT NULL REFERENCES produit(id),
  lieu_id       INTEGER NOT NULL REFERENCES lieu(id),
  qtt           INTEGER NOT NULL,
  prix_unitaire INTEGER NOT NULL,         -- prix le jour de la vente
  total         INTEGER NOT NULL          -- qtt x prix_unitaire
);

CREATE TABLE IF NOT EXISTS depense (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  date    TEXT NOT NULL,                  -- AAAA-MM-JJ
  libelle TEXT NOT NULL,                  -- ex. : manioc 20 kg
  montant INTEGER NOT NULL
);
```

Données de départ (prix et lieu à remplacer par les vrais) :

```sql
INSERT OR IGNORE INTO produit (id, nom, prix_unitaire) VALUES
  (1, 'Godrogodro', 500),
  (2, 'Mofo mangahazo', 500);

INSERT OR IGNORE INTO lieu (id, nom) VALUES (1, 'Lieu 1');
```

Le prix est recopié dans `vente` : si le prix change plus tard, les anciennes ventes restent justes.

## 4. Écrans

| Écran | Contenu |
|---|---|
| Accueil | Total ventes, total dépenses et bénéfice du mois |
| Vente | Lieu, puis une ou plusieurs lignes (produit, quantité, prix automatique, total), bouton Valider, liste des ventes du jour |
| Dépense | Date, libellé, montant, bouton Valider, liste des dépenses du mois |

Le formulaire multiple enregistre une ligne dans `vente` pour chaque produit.

## 5. Services

En Vue, un service est un simple fichier TypeScript qui exporte des fonctions. Les écrans les importent.

| Fichier dans `src/services/` | Fonctions |
|---|---|
| `database.ts` | `ouvrirBase()` : ouvrir la base, créer les tables |
| `produit.ts` | `getAllProduits()`, `getProduitById()` |
| `lieu.ts` | `getAllLieux()` |
| `vente.ts` | `calculerVente()`, `insertVente()`, `getVentesDuJour()` |
| `depense.ts` | `insertDepense()`, `getDepensesDuMois()` |
| `bilan.ts` | `getBenefice(mois)` |

Organisation du projet :

```
src/
├── main.ts              appelle ouvrirBase() avant d'afficher l'application
├── router/index.ts      les 3 onglets
├── services/            les fichiers du tableau ci-dessus
└── views/
    ├── TabsPage.vue     la barre d'onglets
    ├── AccueilPage.vue
    ├── VentePage.vue
    └── DepensePage.vue
```

Ionic garde les onglets en mémoire : recharger les données avec `onIonViewWillEnter()` et non `onMounted()`, sinon l'Accueil affiche d'anciens totaux.

## 6. Calcul du bénéfice

Le bénéfice se regarde **par mois**. Par jour, il serait faux : très négatif les jours d'achat, trop élevé les autres jours.

```sql
-- ? = le mois, par exemple '2026-12' (à donner 2 fois)
SELECT
  (SELECT IFNULL(SUM(total), 0)   FROM vente   WHERE substr(date, 1, 7) = ?) -
  (SELECT IFNULL(SUM(montant), 0) FROM depense WHERE substr(date, 1, 7) = ?)
  AS benefice;
```

## 7. Étapes

1. [ ] Créer le projet Ionic Vue.
2. [ ] Installer un APK presque vide sur le téléphone, pour vérifier que tout marche.
3. [ ] Créer la base et les tables.
4. [ ] Écran Vente.
5. [ ] Écran Dépense.
6. [ ] Accueil avec le bénéfice.
7. [ ] Export des données (sauvegarde).

---

# Partie B : installer sur le téléphone

## 8. Créer le projet

Sur le PC, installer Node.js (version 24 ou plus) et Android Studio, puis :

```bash
npm install -g @ionic/cli
ionic start gestion-gouter tabs --type=vue
cd gestion-gouter
npm install @capacitor/android @capacitor-community/sqlite
ionic build
npx cap add android
```

Le plugin SQLite et Capacitor doivent avoir la même version majeure.

## 9. Tester sur le téléphone

Activer le débogage USB, brancher le téléphone, puis après chaque modification :

```bash
ionic build
npx cap sync android
npx cap run android
```

Avec `ionic serve` (navigateur), SQLite ne marche pas sans configurer `jeep-sqlite`. Le plus simple est de tester sur le téléphone.

## 10. Créer l'APK

```bash
cd android
./gradlew assembleDebug
```

Sous Windows (CMD) : `gradlew assembleDebug`.

Fichier obtenu : `android/app/build/outputs/apk/debug/app-debug.apk`

**Attention** : désinstaller l'application efface les données. Faire un export avant.

---

# Partie C : améliorations (plus tard)

Chaque ajout complète la version simple, sans supprimer les données.

## 11. Trosa (dettes)

```sql
ALTER TABLE vente ADD COLUMN client TEXT;
ALTER TABLE vente ADD COLUMN reste_a_payer INTEGER NOT NULL DEFAULT 0;
```

## 12. Production et stock (bouton « Transformer »)

```sql
CREATE TABLE IF NOT EXISTS production (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  date         TEXT NOT NULL,
  produit_id   INTEGER NOT NULL REFERENCES produit(id),
  qtt_produite INTEGER NOT NULL
);
```

Quantité disponible = total produit − total vendu depuis le début du suivi de la production.

## 13. Matières premières

```sql
CREATE TABLE IF NOT EXISTS matiere (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  nom   TEXT NOT NULL,                    -- manioc, sucre, coco...
  unite TEXT                              -- kg, litre, pièce
);

ALTER TABLE depense ADD COLUMN matiere_id INTEGER REFERENCES matiere(id);
ALTER TABLE depense ADD COLUMN qtt REAL;
```

## 14. Autres idées

- Écran Paramètres pour modifier produits, prix et lieux.
- Bénéfice par pièce : prix unitaire − (dépenses ÷ quantité produite).
- Plusieurs téléphones qui partagent les mêmes ventes : seul cas où un serveur (Node.js) devient utile.
