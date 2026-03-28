<template>
  <div class="container" style="margin-top: 3%; margin-bottom: 5%; width: 75%; justify-content: center; font-size: 16px">
    <h3 class="list-header">Signed in admin</h3>
    <table class="table table-striped table-bordered table-hover">
      <tbody style="font-weight: 500">
        <tr>
          <td>User name</td>
          <td>{{ keycloak.tokenParsed.preferred_username }}</td>
        </tr>
        <tr>
          <td>Email</td>
          <td>{{ keycloak.tokenParsed.email }}</td>
        </tr>
        <tr>
          <td>First name</td>
          <td>{{ keycloak.tokenParsed.given_name }}</td>
        </tr>
        <tr>
          <td>Last name</td>
          <td>{{ keycloak.tokenParsed.family_name }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'AdminInfoComponent',
  computed: {
    keycloak() {
      return this.$keycloak
    },
  },
  mounted() {
    this.$keycloak.updateToken(30)
      .then(() => {
        console.log(this.$keycloak)
        console.log(this.$keycloak.realmAccess.roles.includes('admin') ? 'yes' : 'no')
      })
      .catch(() => console.log('Failed to refresh token'))

    this.$keycloak.loadUserProfile()
      .then((profile) => console.log(typeof profile))
      .catch(() => console.log('Failed to load user profile'))
  },
}
</script>
