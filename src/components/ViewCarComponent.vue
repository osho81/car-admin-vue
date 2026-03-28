<template>
  <div class="container" style="margin-top: 3%; margin-bottom: 5%; width: 75%; justify-content: center; font-size: 12px">
    <div class="card" style="margin-left: 15%; width: 70%">
      <div class="card-body">
        <h5 class="card-title">Details for car with id {{ car.id }}</h5>
      </div>

      <table class="table table-striped table-bordered table-hover">
        <tbody style="font-weight: 500">
          <tr><td>Car ID</td><td>{{ car.id }}</td></tr>
          <tr><td>Registration Nr</td><td>{{ car.regNr }}</td></tr>
          <tr><td>Model</td><td>{{ car.model }}</td></tr>
          <tr><td>Type</td><td>{{ car.type }}</td></tr>
          <tr><td>Model Year</td><td>{{ car.modelYear }}</td></tr>
          <tr><td>SEK per day</td><td>{{ car.dailySek }}</td></tr>
        </tbody>
      </table>

      <div class="card-body">
        <div class="separate-btns-row">
          <button class="btn btn-warning neutral-btn broad-btn" @click="backToListCars">
            <span class="not-clickable-part"><font-awesome-icon icon="arrow-left" /></span>
          </button>
          {{ ' ' }}
          <button class="btn btn-primary" @click="editCar">Edit</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CarService from '../services/CarService'

export default {
  name: 'ViewCarComponent',
  data() {
    return { car: '' }
  },
  mounted() {
    const id = this.$route.params.id
    CarService.getAllCars(this.$keycloak.token)
      .then((response) => {
        const found = response.data.find((c) => c.id === Number(id))
        if (found) this.car = found
      })
      .catch((error) => console.log(error))
  },
  methods: {
    editCar() {
      this.$router.push(`/update-car-view/${this.$route.params.id}`)
    },
    backToListCars() {
      this.$router.replace('/allcars')
    },
  },
}
</script>
