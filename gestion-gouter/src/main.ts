import { IonicVue } from '@ionic/vue';
import { createApp } from 'vue';

import App from './App.vue';
import router from './router';

/* Core CSS required for Ionic components to work properly */
import '@ionic/vue/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/vue/css/normalize.css';
import '@ionic/vue/css/structure.css';
import '@ionic/vue/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/vue/css/padding.css';
import '@ionic/vue/css/float-elements.css';
import '@ionic/vue/css/text-alignment.css';
import '@ionic/vue/css/text-transformation.css';
import '@ionic/vue/css/flex-utils.css';
import '@ionic/vue/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* @import '@ionic/vue/css/palettes/dark.always.css'; */
/* @import '@ionic/vue/css/palettes/dark.class.css'; */
import '@ionic/vue/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

/* SQLite dans le navigateur (pendant le développement) */
import { defineCustomElements as jeepSqlite } from 'jeep-sqlite/loader';
import { ouvrirBase } from './services/database';

jeepSqlite(window);

const app = createApp(App).use(IonicVue).use(router);

Promise.all([ouvrirBase(), router.isReady()])
  .then(() => app.mount('#app'))
  .catch((err) => {
    console.error('Erreur à l’ouverture de la base :', err);
    document.body.innerText = 'Erreur base de données : ' + err;
  });
