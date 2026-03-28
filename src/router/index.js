import { createRouter, createWebHistory } from 'vue-router'

import WelcomeComponent from '../components/WelcomeComponent.vue'
import AdminInfoComponent from '../components/AdminInfoComponent.vue'
import ListAllCarsComponent from '../components/ListAllCarsComponent.vue'
import ListCarsByTypeComponent from '../components/ListCarsByTypeComponent.vue'
import AddCarComponent from '../components/AddCarComponent.vue'
import ListCustomersComponent from '../components/ListCustomersComponent.vue'
import ViewCustomerComponent from '../components/ViewCustomerComponent.vue'
import ViewCarComponent from '../components/ViewCarComponent.vue'
import UpdateCarComponent from '../components/UpdateCarComponent.vue'

const routes = [
  { path: '/', component: WelcomeComponent },
  { path: '/admininfo', component: AdminInfoComponent },
  { path: '/allcars', component: ListAllCarsComponent },
  { path: '/customers', component: ListCustomersComponent },
  { path: '/minicars', component: ListCarsByTypeComponent, props: { type: 'mini' } },
  { path: '/sedancars', component: ListCarsByTypeComponent, props: { type: 'sedan' } },
  { path: '/sportcars', component: ListCarsByTypeComponent, props: { type: 'sport' } },
  { path: '/cabcars', component: ListCarsByTypeComponent, props: { type: 'cab' } },
  { path: '/suvcars', component: ListCarsByTypeComponent, props: { type: 'suv' } },
  { path: '/buscars', component: ListCarsByTypeComponent, props: { type: 'bus' } },
  { path: '/addcar', component: AddCarComponent },
  { path: '/customer/:id', component: ViewCustomerComponent },
  { path: '/car/:id', component: ViewCarComponent },
  { path: '/update-car-view/:id', component: UpdateCarComponent },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
