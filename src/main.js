import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'  
import './index.css'
import './App.css'

import { library } from '@fortawesome/fontawesome-svg-core'
import { faInfo, faSortUp, faSortDown, faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

library.add(faInfo, faSortUp, faSortDown, faArrowLeft)

import Keycloak from 'keycloak-js'

const keycloak = new Keycloak({
  url: 'http://localhost:8080',
  realm: 'car-rental-realm',
  clientId: 'car-rental-v100',
})

keycloak.init({ onLoad: 'login-required' }).then(() => {
  const app = createApp(App)
  app.config.globalProperties.$keycloak = keycloak
  app.component('font-awesome-icon', FontAwesomeIcon)
  app.use(router)
  app.mount('#app')
}).catch(() => {
  console.error('Keycloak init failed')
})
