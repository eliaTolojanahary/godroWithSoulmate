<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Accueil</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <ion-item lines="none">
        <ion-button slot="start" fill="clear" aria-label="Mois précédent" @click="changerMois(-1)">
          <ion-icon slot="icon-only" :icon="chevronBack" />
        </ion-button>
        <ion-label class="ion-text-center">{{ nomMois(mois) }}</ion-label>
        <ion-button slot="end" fill="clear" aria-label="Mois suivant" :disabled="estMoisActuel()" @click="changerMois(1)">
          <ion-icon slot="icon-only" :icon="chevronForward" />
        </ion-button>
      </ion-item>

      <ion-list>
        <ion-item>
          <ion-label>Total ventes</ion-label>
          <ion-note slot="end">{{ bilan.ventes }} Ar</ion-note>
        </ion-item>
        <ion-item>
          <ion-label>Total dépenses</ion-label>
          <ion-note slot="end">{{ bilan.depenses }} Ar</ion-note>
        </ion-item>
        <ion-item>
          <ion-label>Bénéfice</ion-label>
          <ion-note slot="end" :color="bilan.benefice < 0 ? 'danger' : 'success'">{{ bilan.benefice }} Ar</ion-note>
        </ion-item>
      </ion-list>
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
  IonButton,
  IonIcon,
  onIonViewWillEnter,
} from '@ionic/vue';
import { chevronBack, chevronForward } from 'ionicons/icons';
import { ref } from 'vue';

import type { Bilan } from '@/models/Bilan';
import { getBenefice } from '@/services/bilan';
import { aujourdhui, decalerMois, nomMois } from '@/utils/date';

const mois = ref(aujourdhui().slice(0, 7)); // mois affiché, AAAA-MM
const bilan = ref<Bilan>({ ventes: 0, depenses: 0, benefice: 0 });

function estMoisActuel(): boolean {
  return mois.value === aujourdhui().slice(0, 7);
}

async function chargerBilan() {
  bilan.value = await getBenefice(mois.value);
}

async function changerMois(decalage: number) {
  mois.value = decalerMois(mois.value, decalage);
  await chargerBilan();
}

onIonViewWillEnter(chargerBilan);
</script>
