<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Vente</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <ion-list>
        <ion-item>
          <ion-select v-model="lieuId" label="Lieu" placeholder="Choisir" interface="popover">
            <ion-select-option v-for="l in lieux" :key="l.id" :value="l.id">{{ l.nom }}</ion-select-option>
          </ion-select>
        </ion-item>
        <ion-item>
          <ion-select v-model="produitId" label="Produit" placeholder="Choisir" interface="popover">
            <ion-select-option v-for="p in produits" :key="p.id" :value="p.id">{{ p.nom }}</ion-select-option>
          </ion-select>
        </ion-item>
        <ion-item>
          <ion-input v-model="qtt" label="Quantité" type="number" inputmode="numeric" min="1" />
        </ion-item>
        <ion-item>
          <ion-label>Prix</ion-label>
          <ion-note slot="end">{{ prix }} Ar</ion-note>
        </ion-item>
        <ion-item>
          <ion-label>Total</ion-label>
          <ion-note slot="end">{{ total }} Ar</ion-note>
        </ion-item>
      </ion-list>
      <ion-button expand="block" :disabled="!valide || enCours" @click="valider">Valider</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonNote,
  IonSelect,
  IonSelectOption,
  IonInput,
  IonButton,
  onIonViewWillEnter,
  toastController,
} from '@ionic/vue';
import { computed, ref } from 'vue';

import type { Lieu } from '@/models/Lieu';
import type { Produit } from '@/models/Produit';
import { getAllLieux } from '@/services/lieu';
import { getAllProduits } from '@/services/produit';
import { calculerVente, insertVente } from '@/services/vente';

const produits = ref<Produit[]>([]);
const lieux = ref<Lieu[]>([]);

const lieuId = ref<number>();
const produitId = ref<number>();
const qtt = ref<number | string>(1); // ion-input renvoie du texte
const enCours = ref(false);

const prix = computed(() => produits.value.find((p) => p.id === produitId.value)?.prix_unitaire ?? 0);
const total = computed(() => calculerVente(Number(qtt.value), prix.value));

/** Le formulaire est-il bien rempli ? */
const valide = computed(() => {
  const lieuChoisi = lieuId.value !== undefined;
  const produitChoisi = produitId.value !== undefined;
  const quantite = Number(qtt.value);
  const quantiteBonne = Number.isInteger(quantite) && quantite > 0;

  return lieuChoisi && produitChoisi && quantiteBonne;
});

onIonViewWillEnter(async () => {
  produits.value = await getAllProduits();
  lieux.value = await getAllLieux();
  if (lieux.value.length === 1) lieuId.value = lieux.value[0].id;
});

async function afficherMessage(message: string) {
  const toast = await toastController.create({ message, duration: 2000 });
  await toast.present();
}

async function valider() {
  if (!valide.value || enCours.value) return;
  enCours.value = true;
  try {
    await insertVente(produitId.value!, lieuId.value!, Number(qtt.value));
    await afficherMessage('Vente enregistrée');
  } catch {
    await afficherMessage("Erreur : la vente n'est pas enregistrée");
  } finally {
    enCours.value = false;
  }
}
</script>
