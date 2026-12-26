<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Vente</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <h2>Produits</h2>
      <p v-for="p in produits" :key="p.id">{{ p.nom }} : {{ p.prix_unitaire }} Ar</p>
      <h2>Lieux</h2>
      <p v-for="l in lieux" :key="l.id">{{ l.nom }}</p>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, onIonViewWillEnter } from '@ionic/vue';
import type { Produit } from '@/models/Produit';
import type { Lieu } from '@/models/Lieu';
import { getAllProduits } from '@/services/produit';
import { getAllLieux } from '@/services/lieu';

const produits = ref<Produit[]>([]);
const lieux = ref<Lieu[]>([]);

onIonViewWillEnter(async () => {
  produits.value = await getAllProduits();
  lieux.value = await getAllLieux();
});
</script>
