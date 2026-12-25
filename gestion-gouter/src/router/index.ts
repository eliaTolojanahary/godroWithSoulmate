import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

import TabsPage from '../views/TabsPage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/tabs/accueil',
  },
  {
    path: '/tabs/',
    component: TabsPage,
    children: [
      {
        path: '',
        redirect: '/tabs/accueil',
      },
      {
        path: 'accueil',
        component: () => import('@/views/AccueilPage.vue'),
      },
      {
        path: 'vente',
        component: () => import('@/views/VentePage.vue'),
      },
      {
        path: 'depense',
        component: () => import('@/views/DepensePage.vue'),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
