<template>
  <div>
    <div class="container" style="margin-top: 3%; margin-bottom: 5%; width: 75%; justify-content: center">
      <div class="card" style="margin-left: 20%; width: 60%">
        <div class="card-body">
          <h5 class="card-title" style="font-size: 24px">Car details</h5>
          <p class="card-text">Please enter car details and press submit when done</p>

          <div style="font-size: 14px; font-weight: 500">
            <div class="mb-2">
              <label class="form-label">Registration Number</label>
              <input class="form-control form-control-sm" type="text" placeholder="Enter reg.nr"
                v-model="regNr" />
            </div>
            <div class="mb-2">
              <label class="form-label">Model/Brand</label>
              <input class="form-control form-control-sm" type="text" placeholder="Enter model"
                v-model="model" />
            </div>
            <div class="mb-2">
              <label class="form-label">Type</label>
              <select class="form-select" v-model="type">
                <option value="">Select car Type</option>
                <option value="MINI">Mini</option>
                <option value="SEDAN">Sedan</option>
                <option value="SPORT">Sport</option>
                <option value="CAB">Cab</option>
                <option value="SUV">Suv</option>
                <option value="BUS">Bus</option>
              </select>
            </div>
            <div class="mb-2">
              <label class="form-label">Model Year</label>
              <input class="form-control form-control-sm" type="number" placeholder="Example: 2021"
                min="1980" max="2099" step="1" v-model="modelYear" />
            </div>
            <div class="mb-2">
              <label class="form-label">SEK per day</label>
              <input class="form-control form-control-sm" type="number" placeholder="Enter SEK/day"
                min="0" max="2000" step="10" v-model="dailySek" />
            </div>

            <div class="separate-btns-row" style="margin-top: 10px">
              <button class="btn btn-warning neutral-btn" @click="goToCarsList">Cancel</button>
              <button class="btn btn-primary" @click="createCar">Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CarService from '../services/CarService'

export default {
  name: 'AddCarComponent',
  data() {
    return {
      regNr: '',
      model: '',
      type: '',
      modelYear: '',
      dailySek: '',
    }
  },
  methods: {
    createCar() {
      const car = {
        regNr: this.regNr,
        model: this.model,
        type: this.type,
        modelYear: this.modelYear,
        dailySek: this.dailySek,
      }
      CarService.createCar(car, this.$keycloak.token)
        .then(() => this.$router.push('/allcars'))
        .catch((error) => console.log(error))
    },
    goToCarsList() {
      this.$router.push('/allcars')
    },
  },
}
</script>
