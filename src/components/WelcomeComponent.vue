<template>
  <div class="welcome-main">
    <h2 style="font-weight: 800">Welcome To Car Rentals</h2>
    <br />
    <router-link to="/customers" class="btn btn-primary">All Customers</router-link>
    {{ ' ' }}
    <router-link to="/allcars" class="btn btn-primary">List All Cars</router-link>
  </div>
</template>

<script>
export default { name: 'WelcomeComponent' }
</script>
