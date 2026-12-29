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
      </ion-list>

      <ion-list v-for="ligne in lignes" :key="ligne.id">
        <ion-item>
          <ion-select v-model="ligne.produitId" label="Produit" placeholder="Choisir" interface="popover">
            <ion-select-option v-for="p in produits" :key="p.id" :value="p.id">{{ p.nom }}</ion-select-option>
          </ion-select>
        </ion-item>
        <ion-item>
          <ion-input v-model="ligne.qtt" label="Quantité" type="number" inputmode="numeric" min="1" />
        </ion-item>
        <ion-item>
          <ion-label>
            Total : {{ totalLigne(ligne) }} Ar
            <p>Prix : {{ prixLigne(ligne) }} Ar</p>
          </ion-label>
          <ion-button
            v-if="lignes.length > 1"
            slot="end"
            fill="clear"
            color="danger"
            :disabled="enCours"
            @click="retirerLigne(ligne.id)"
          >
            Retirer
          </ion-button>
        </ion-item>
      </ion-list>

      <ion-button expand="block" fill="outline" :disabled="enCours" @click="ajouterLigne">Ajouter un produit</ion-button>
      <ion-item>
        <ion-label>Total général</ion-label>
        <ion-note slot="end">{{ totalGeneral }} Ar</ion-note>
      </ion-item>
      <ion-button expand="block" :disabled="!valide || enCours" @click="valider">Valider</ion-button>

      <ion-list>
        <ion-list-header>
          <ion-label>Ventes du jour</ion-label>
        </ion-list-header>
        <ion-item v-if="ventes.length === 0">
          <ion-label>Aucune vente aujourd'hui</ion-label>
        </ion-item>
        <ion-item v-for="v in ventes" :key="v.id">
          <ion-label>
            {{ v.qtt }} × {{ v.produit_nom }}
            <p>{{ v.lieu_nom }}</p>
          </ion-label>
          <ion-note slot="end">{{ v.total }} Ar</ion-note>
        </ion-item>
        <ion-item>
          <ion-label>Total du jour</ion-label>
          <ion-note slot="end">{{ totalDuJour }} Ar</ion-note>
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
import type { VenteDetail } from '@/models/Vente';
import { getAllLieux } from '@/services/lieu';
import { getAllProduits } from '@/services/produit';
import { calculerVente, getVentesDuJour, insertVentes } from '@/services/vente';

interface LigneFormulaire {
  id: number; // pour que Vue reconnaisse chaque ligne
  produitId?: number;
  qtt: number | string; // ion-input renvoie du texte
}

let prochainId = 1;
function nouvelleLigne(): LigneFormulaire {
  return { id: prochainId++, produitId: undefined, qtt: 1 };
}

const produits = ref<Produit[]>([]);
const lieux = ref<Lieu[]>([]);

const lieuId = ref<number>();
const lignes = ref<LigneFormulaire[]>([nouvelleLigne()]);
const enCours = ref(false);

function ajouterLigne() {
  lignes.value.push(nouvelleLigne());
}

function retirerLigne(id: number) {
  lignes.value = lignes.value.filter((l) => l.id !== id);
}

function prixLigne(ligne: LigneFormulaire): number {
  return produits.value.find((p) => p.id === ligne.produitId)?.prix_unitaire ?? 0;
}

function totalLigne(ligne: LigneFormulaire): number {
  return calculerVente(Number(ligne.qtt), prixLigne(ligne));
}

const totalGeneral = computed(() => lignes.value.reduce((somme, l) => somme + totalLigne(l), 0));

/** Le lieu est choisi et toutes les lignes sont bien remplies. */
const valide = computed(() => {
  const lieuChoisi = lieuId.value !== undefined;
  const lignesBonnes = lignes.value.every((ligne) => {
    const quantite = Number(ligne.qtt);
    return ligne.produitId !== undefined && Number.isInteger(quantite) && quantite > 0;
  });

  return lieuChoisi && lignesBonnes;
});

const ventes = ref<VenteDetail[]>([]); // ventes du jour, vide au départ

const totalDuJour = computed(() => ventes.value.reduce((somme, v) => somme + v.total, 0));

async function chargerVentes() {
  ventes.value = await getVentesDuJour();
}

onIonViewWillEnter(async () => {
  produits.value = await getAllProduits();
  lieux.value = await getAllLieux();
  if (lieux.value.length === 1) lieuId.value = lieux.value[0].id;
  await chargerVentes();
});

async function afficherMessage(message: string) {
  const toast = await toastController.create({ message, duration: 2000 });
  await toast.present();
}

async function valider() {
  if (!valide.value || enCours.value) return;
  enCours.value = true;
  try {
    await insertVentes(
      lieuId.value!,
      lignes.value.map((l) => ({ produitId: l.produitId!, qtt: Number(l.qtt) })),
    );
    lignes.value = [nouvelleLigne()]; // on vide le formulaire, le lieu reste
    await afficherMessage('Vente enregistrée');
  } catch {
    await afficherMessage("Erreur : la vente n'est pas enregistrée");
  } finally {
    enCours.value = false;
  }
  await chargerVentes();
}
</script>
