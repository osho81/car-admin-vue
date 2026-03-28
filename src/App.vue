<template>
  <div>
    <HeaderComponent />
    <div class="container">
      <router-view />
    </div>
    <FooterComponent />
  </div>
</template>

<script>
import HeaderComponent from './components/HeaderComponent.vue'
import FooterComponent from './components/FooterComponent.vue'

export default {
  name: 'App',
  components: { HeaderComponent, FooterComponent },
}
</script>
