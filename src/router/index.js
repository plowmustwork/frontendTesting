import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import UeExplorer from '../views/UeExplorer.vue'
import ImportUe from '../views/ImportUe.vue'
import Etudiants from '../views/Etudiants.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/',          component: Dashboard,  meta: { title: 'Dashboard' } },
    { path: '/ue',        component: UeExplorer, meta: { title: 'UE Explorer' } },
    { path: '/import',    component: ImportUe,   meta: { title: 'Import UE' } },
    { path: '/etudiants', component: Etudiants,  meta: { title: 'Étudiants' } },
  ]
})
