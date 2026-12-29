<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Dépense</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <ion-list>
        <ion-item>
          <ion-input v-model="date" label="Date" type="date" />
        </ion-item>
        <ion-item>
          <ion-input v-model="libelle" label="Libellé" placeholder="ex. : manioc 20 kg" />
        </ion-item>
        <ion-item>
          <ion-input v-model="montant" label="Montant (Ar)" type="number" inputmode="numeric" min="1" />
        </ion-item>
      </ion-list>
      <ion-button expand="block" :disabled="!valide || enCours" @click="valider">Valider</ion-button>

      <ion-list>
        <ion-list-header>
          <ion-label>Dépenses du mois</ion-label>
        </ion-list-header>
        <ion-item v-if="depenses.length === 0">
          <ion-label>Aucune dépense ce mois-ci</ion-label>
        </ion-item>
        <ion-item v-for="d in depenses" :key="d.id">
          <ion-label>
            {{ d.libelle }}
            <p>{{ d.date }}</p>
          </ion-label>
          <ion-note slot="end">{{ d.montant }} Ar</ion-note>
        </ion-item>
        <ion-item>
          <ion-label>Total du mois</ion-label>
          <ion-note slot="end">{{ totalDuMois }} Ar</ion-note>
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
  IonListHeader,
  IonItem,
  IonLabel,
  IonNote,
  IonInput,
  IonButton,
  onIonViewWillEnter,
  toastController,
} from '@ionic/vue';
import { computed, ref } from 'vue';

import type { Depense } from '@/models/Depense';
import { getDepensesDuMois, insertDepense } from '@/services/depense';
import { aujourdhui } from '@/utils/date';

const date = ref(aujourdhui());
const libelle = ref('');
const montant = ref<number | string>(''); // ion-input renvoie du texte
const enCours = ref(false);
const depenses = ref<Depense[]>([]); // dépenses du mois, vide au départ

const totalDuMois = computed(() => depenses.value.reduce((somme, d) => somme + d.montant, 0));

/** Le formulaire est-il bien rempli ? */
const valide = computed(() => {
  const dateChoisie = date.value !== '';
  const libelleRempli = libelle.value.trim() !== '';
  const somme = Number(montant.value);
  const montantBon = Number.isInteger(somme) && somme > 0;

  return dateChoisie && libelleRempli && montantBon;
});

async function chargerDepenses() {
  const mois = aujourdhui().slice(0, 7); // '2026-12-29' devient '2026-12'
  depenses.value = await getDepensesDuMois(mois);
}

onIonViewWillEnter(chargerDepenses);

async function afficherMessage(message: string) {
  const toast = await toastController.create({ message, duration: 2000 });
  await toast.present();
}

async function valider() {
  if (!valide.value || enCours.value) return;
  enCours.value = true;
  try {
    await insertDepense(date.value, libelle.value, Number(montant.value));
    libelle.value = ''; // la date reste
    montant.value = '';
    await afficherMessage('Dépense enregistrée');
  } catch {
    await afficherMessage("Erreur : la dépense n'est pas enregistrée");
  } finally {
    enCours.value = false;
  }
  await chargerDepenses();
}
</script>
