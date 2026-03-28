<template>
  <div style="margin-bottom: 5%; font-size: 12px">

    <!-- Delete confirmation alert -->
    <div style="position: fixed; margin-left: 25%; z-index: 9999" v-if="show">
      <div class="alert alert-danger">
        <h5 class="alert-heading">WARNING!</h5>
        <p>You are about to delete the car; please confirm or cancel:</p>
        <hr />
        <div class="d-flex justify-content-between">
          <button class="btn neutral-btn" @click="show = false">Cancel</button>
          <button class="btn delete-btn btn-danger" @click="deleteCar">Confirm</button>
        </div>
      </div>
    </div>

    <h3 class="list-header">Cars</h3>

    <table class="table table-striped table-bordered table-hover">
      <thead>
        <tr>
          <th><span id="id" @click="sortTable">
            # <span class="not-clickable-part"><font-awesome-icon :icon="idArrow" /></span>
          </span></th>
          <th><span id="regNr" @click="sortTable">
            Reg. Nr <span class="not-clickable-part"><font-awesome-icon :icon="regNrArrow" /></span>
          </span></th>
          <th>Type</th>
          <th><span id="model" @click="sortTable">
            Model <span class="not-clickable-part"><font-awesome-icon :icon="modelArrow" /></span>
          </span></th>
          <th><span id="modelYear" @click="sortTable">
            Model Year <span class="not-clickable-part"><font-awesome-icon :icon="modelYearArrow" /></span>
          </span></th>
          <th><span id="dailySek" @click="sortTable">
            SEK/day <span class="not-clickable-part"><font-awesome-icon :icon="dailySekArrow" /></span>
          </span></th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody style="font-weight: 500">
        <tr v-for="(car, index) in carsByType" :key="index">
          <td>{{ car.id }}</td>
          <td>{{ car.regNr }}</td>
          <td>{{ car.type }}</td>
          <td>{{ car.model }}</td>
          <td>{{ car.modelYear }}</td>
          <td>{{ car.dailySek }}</td>
          <td class="btns-td">
            <button class="btn neutral-btn info-btn" @click="viewCarDetails(car.id)">
              <span class="not-clickable-part"><font-awesome-icon icon="info" /></span>
            </button>
            {{ ' ' }}
            <button class="btn delete-btn btn-danger" @click="prepareDelete(car)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

  </div>
</template>

<script>
import CarService from '../services/CarService'
import OrderService from '../services/OrderService'
import { faSortDown, faSortUp } from '@fortawesome/free-solid-svg-icons'

export default {
  name: 'ListCarsByTypeComponent',
  props: {
    type: { type: String, required: true },
  },
  data() {
    return {
      carsByType: [],
      isLoading: false,
      show: false,
      carToDelete: '',
      carsWithSameType: [],
      ordersToHandle: [],
      idArrow: faSortDown,
      regNrArrow: faSortDown,
      modelArrow: faSortDown,
      modelYearArrow: faSortDown,
      dailySekArrow: faSortDown,
    }
  },
  mounted() {
    this.loadCars()
  },
  watch: {
    type() {
      this.loadCars()
    },
  },
  methods: {
    loadCars() {
      this.isLoading = true
      this.carsByType = []
      CarService.getAllCars(this.$keycloak.token)
        .then((response) => {
          this.carsByType = response.data.filter(
            (car) => car.type === this.type.toUpperCase()
          )
          this.isLoading = false
        })
        .catch((error) => console.log(error))
    },

    sortTable(e) {
      const currentId = e.target.id
      switch (currentId) {
        case 'id':
          if (Number(this.carsByType[0].id) > Number(this.carsByType[1].id)) {
            this.carsByType = [...this.carsByType].sort((a, b) => a.id - b.id)
            this.idArrow = faSortDown
          } else {
            this.carsByType = [...this.carsByType].sort((a, b) => b.id - a.id)
            this.idArrow = faSortUp
          }
          break
        case 'regNr': {
          let sorted = true
          for (let i = 0; i < this.carsByType.length - 1; i++) {
            if (this.carsByType[i].regNr.localeCompare(this.carsByType[i + 1].regNr) === 1) { sorted = false; break }
          }
          this.carsByType = sorted
            ? [...this.carsByType].sort((a, b) => b.regNr.localeCompare(a.regNr))
            : [...this.carsByType].sort((a, b) => a.regNr.localeCompare(b.regNr))
          this.regNrArrow = sorted ? faSortUp : faSortDown
          break
        }
        case 'model': {
          let sorted = true
          for (let i = 0; i < this.carsByType.length - 1; i++) {
            if (this.carsByType[i].model.localeCompare(this.carsByType[i + 1].model) === 1) { sorted = false; break }
          }
          this.carsByType = sorted
            ? [...this.carsByType].sort((a, b) => b.model.localeCompare(a.model))
            : [...this.carsByType].sort((a, b) => a.model.localeCompare(b.model))
          this.modelArrow = sorted ? faSortUp : faSortDown
          break
        }
        case 'modelYear': {
          let sorted = true
          for (let i = 0; i < this.carsByType.length - 1; i++) {
            if (this.carsByType[i].modelYear > this.carsByType[i + 1].modelYear) { sorted = false; break }
          }
          this.carsByType = sorted
            ? [...this.carsByType].sort((a, b) => b.modelYear - a.modelYear)
            : [...this.carsByType].sort((a, b) => a.modelYear - b.modelYear)
          this.modelYearArrow = sorted ? faSortUp : faSortDown
          break
        }
        case 'dailySek': {
          let sorted = true
          for (let i = 0; i < this.carsByType.length - 1; i++) {
            if (this.carsByType[i].dailySek > this.carsByType[i + 1].dailySek) { sorted = false; break }
          }
          this.carsByType = sorted
            ? [...this.carsByType].sort((a, b) => b.dailySek - a.dailySek)
            : [...this.carsByType].sort((a, b) => a.dailySek - b.dailySek)
          this.dailySekArrow = sorted ? faSortUp : faSortDown
          break
        }
      }
      this.$router.replace(`/${this.type.toLowerCase()}cars`)
    },

    prepareDelete(car) {
      this.carToDelete = car
      this.ordersToHandle = []
      this.carsWithSameType = []

      OrderService.getAllOrders(this.$keycloak.token)
        .then((response) => {
          response.data.forEach((order) => {
            const today = new Date()
            const currentOrderEnd = new Date(order.lastRentalDay)
            if (Number(order.carId) === Number(car.id) && currentOrderEnd > today) {
              this.ordersToHandle.push(order)
            }
          })
        })
        .catch((error) => console.log(error))

      this.carsByType.forEach((c) => {
        if (
          c.type.toUpperCase() === car.type.toUpperCase() &&
          Number(c.id) !== Number(car.id)
        ) {
          this.carsWithSameType.push(c)
        }
      })

      this.show = true
    },

    async deleteCar() {
      if (this.ordersToHandle.length > 0 && this.carsWithSameType.length > 0) {
        for (const order of this.ordersToHandle) {
          const newOrderDetails = {
            id: order.id, orderNr: order.orderNr, canceled: order.canceled,
            firstRentalDay: order.firstRentalDay, lastRentalDay: order.lastRentalDay,
            numberOfDays: order.numberOfDays, customerId: order.customerId,
            carId: this.carsWithSameType[0].id, price: order.price, priceInEuro: order.priceInEuro,
          }
          await OrderService.updateOrder(newOrderDetails).catch((e) => console.log(e))
        }
      } else if (this.ordersToHandle.length > 0 && this.carsWithSameType.length <= 0) {
        for (const order of this.ordersToHandle) {
          const newOrderDetails = { id: order.id, orderNr: order.orderNr, canceled: true }
          await OrderService.updateOrder(newOrderDetails).catch((e) => console.log(e))
        }
      }

      CarService.deleteCar(this.carToDelete, this.$keycloak.token)
        .then(() => console.log('Deleted'))
        .catch((e) => console.log(e))

      this.carsByType = this.carsByType.filter((c) => c.id !== this.carToDelete.id)
      this.show = false
    },

    viewCarDetails(id) {
      this.$router.push(`/car/${id}`)
    },
  },
}
</script>
