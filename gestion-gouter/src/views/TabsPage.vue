<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="accueil" href="/tabs/accueil">
          <ion-icon aria-hidden="true" :icon="home" />
          <ion-label>Accueil</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="vente" href="/tabs/vente">
          <ion-icon aria-hidden="true" :icon="cart" />
          <ion-label>Vente</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="depense" href="/tabs/depense">
          <ion-icon aria-hidden="true" :icon="wallet" />
          <ion-label>Dépense</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import { IonTabBar, IonTabButton, IonTabs, IonLabel, IonIcon, IonPage, IonRouterOutlet } from '@ionic/vue';
import { cart, home, wallet } from 'ionicons/icons';
</script>
