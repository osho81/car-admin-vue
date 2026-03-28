<template>
  <div>
    <nav class="navbar navbar-expand-lg main-navbar-outer">
      <div class="container-fluid main-navbar-inner">
        <a class="navbar-brand" href="#">Car Admin</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <!-- Home dropdown -->
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle nav-item" href="#" role="button" data-bs-toggle="dropdown">
                Home
              </a>
              <ul class="dropdown-menu">
                <li><router-link class="dropdown-item" to="/">Welcome</router-link></li>
                <li><router-link class="nav-item nav-item-thin dropdown-item" to="/admininfo">Admin Info</router-link></li>
                <li>
                  <a class="dropdown-item" href="#" @click.prevent="signout">Signout</a>
                </li>
              </ul>
            </li>

            <!-- Cars dropdown -->
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle nav-item" href="#" role="button" data-bs-toggle="dropdown">
                Cars
              </a>
              <ul class="dropdown-menu">
                <li><router-link class="nav-item dropdown-item" to="/allcars">All Cars</router-link></li>
                <li><hr class="dropdown-divider" /></li>
                <li><router-link class="nav-item dropdown-item" to="/minicars">Mini</router-link></li>
                <li><router-link class="nav-item dropdown-item" to="/sedancars">Sedan</router-link></li>
                <li><router-link class="nav-item dropdown-item" to="/sportcars">Sport</router-link></li>
                <li><router-link class="nav-item dropdown-item" to="/cabcars">Cab</router-link></li>
                <li><router-link class="nav-item dropdown-item" to="/suvcars">Suv</router-link></li>
                <li><router-link class="nav-item dropdown-item" to="/buscars">Bus</router-link></li>
              </ul>
            </li>

            <li class="nav-item">
              <router-link class="nav-link nav-item single-nav-item" to="/addcar">Add Car</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link nav-item single-nav-item" to="/customers">Customers</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </div>
</template>

<script>
export default {
  name: 'HeaderComponent',
  methods: {
    signout() {
      this.$keycloak.logout({ redirectUri: 'http://localhost:3000' })
    },
  },
}
</script>
