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

## Sprint 2 (25/12) : navigation, les 3 onglets 🔄

En cours : remplacer les onglets d'exemple (Tab1, Tab2, Tab3) par Accueil, Vente et Dépense.
