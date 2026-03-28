<template>
  <div class="container" style="margin-top: 3%; margin-bottom: 5%; width: 100%; justify-content: center; font-size: 12px">

    <div class="card" style="margin-left: 25%; width: 50%">
      <div class="card-body">
        <h5 class="card-title">Details for customer with id {{ customer.id }}</h5>
      </div>

      <table class="table table-striped table-bordered table-hover">
        <tbody style="font-weight: 500">
          <tr><td>Social security number</td><td>{{ customer.ssn }}</td></tr>
          <tr><td>Email</td><td>{{ customer.email }}</td></tr>
          <tr><td>Date of birth</td><td>{{ customer.dateOfBirth }}</td></tr>
          <tr><td>First name</td><td>{{ customer.fName }}</td></tr>
          <tr><td>Last name</td><td>{{ customer.lName }}</td></tr>
          <tr><td>Address</td><td>{{ customer.address }}</td></tr>
        </tbody>
      </table>

      <div class="card-body">
        <div class="separate-btns-row">
          <button class="btn btn-warning neutral-btn broad-btn" @click="backToListCustomers">
            <span class="not-clickable-part"><font-awesome-icon icon="arrow-left" /></span>
          </button>
          <button class="btn btn-primary" @click="showOrders">Orders</button>
        </div>
      </div>
    </div>

    <!-- Alert: no orders -->
    <div style="width: 40%; margin-left: 30%; margin-top: 1%" v-if="show">
      <div class="alert alert-info">
        <h6>Customer with id {{ customer.id }} has no orders yet</h6>
        <div class="d-flex justify-content-center">
          <button class="btn neutral-btn" @click="show = false">OK</button>
        </div>
      </div>
    </div>

    <!-- Orders table -->
    <div v-if="showOrNot" style="width: 90%; margin-left: 5%; margin-bottom: 5%">
      <h5 class="list-header">Customer orders</h5>
      <table class="table table-striped table-bordered table-hover">
        <thead>
          <tr>
            <th>Order Nr</th>
            <th>Canceled?</th>
            <th>Start</th>
            <th>End</th>
            <th>Num of days</th>
            <th>Car id</th>
            <th>Price, SEK</th>
          </tr>
        </thead>
        <tbody style="font-weight: 500">
          <tr v-for="(order, index) in orders" :key="index">
            <td>{{ order.orderNr }}</td>
            <td>{{ order.canceled ? 'Yes' : 'No' }}</td>
            <td>{{ order.firstRentalDay }}</td>
            <td>{{ order.lastRentalDay }}</td>
            <td>{{ order.numberOfDays }}</td>
            <td>{{ order.carId }}</td>
            <td>{{ order.price }}</td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script>
import CustomerService from '../services/CustomerService'

export default {
  name: 'ViewCustomerComponent',
  data() {
    return {
      customer: '',
      orders: '',
      show: false,
      showOrNot: false,
    }
  },
  mounted() {
    const id = this.$route.params.id
    CustomerService.getAllCustomers(this.$keycloak.token)
      .then((response) => {
        const found = response.data.find((c) => c.id === Number(id))
        if (found) {
          this.customer = found
          this.orders = found.ordersByCustomer
        }
      })
      .catch((error) => console.log(error))
  },
  methods: {
    backToListCustomers() {
      this.$router.replace('/customers')
    },
    showOrders() {
      if (this.orders.length !== 0) {
        this.showOrNot = !this.showOrNot
      } else {
        this.show = true
      }
    },
  },
}
</script>
