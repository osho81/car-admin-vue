<template>
  <div style="width: 60%; margin-left: 20%; margin-bottom: 5%; font-size: 12px">
    <h3 class="list-header">All Customers</h3>
    <table class="table table-striped table-bordered table-hover">
      <thead>
        <tr>
          <th><span id="ssn" @click="sortTable">
            SSN <span class="not-clickable-part"><font-awesome-icon :icon="ssnArrow" /></span>
          </span></th>
          <th><span id="email" @click="sortTable">
            Email <span class="not-clickable-part"><font-awesome-icon :icon="emailArrow" /></span>
          </span></th>
          <th><span id="lName" @click="sortTable">
            Last name <span class="not-clickable-part"><font-awesome-icon :icon="lNameArrow" /></span>
          </span></th>
          <th><span id="numOrders" @click="sortTable">
            Num of orders <span class="not-clickable-part"><font-awesome-icon :icon="numOrdersArrow" /></span>
          </span></th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody style="font-weight: 500">
        <tr v-for="(customer, index) in allCustomers" :key="index">
          <td>{{ customer.ssn }}</td>
          <td>{{ customer.email }}</td>
          <td>{{ customer.lName }}</td>
          <td>{{ customer.ordersByCustomer.length }}</td>
          <td class="btns-td">
            <button class="btn neutral-btn info-btn" @click="viewCustomerOrders(customer.id)">
              <span class="not-clickable-part"><font-awesome-icon icon="info" /></span>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import CustomerService from '../services/CustomerService'
import { faSortDown, faSortUp } from '@fortawesome/free-solid-svg-icons'

export default {
  name: 'ListCustomersComponent',
  data() {
    return {
      allCustomers: [],
      isLoading: false,
      ssnArrow: faSortDown,
      emailArrow: faSortDown,
      lNameArrow: faSortDown,
      numOrdersArrow: faSortDown,
    }
  },
  mounted() {
    this.isLoading = true
    CustomerService.getAllCustomers(this.$keycloak.token)
      .then((response) => {
        this.allCustomers = response.data
        this.isLoading = false
      })
      .catch((error) => console.log(error))
  },
  methods: {
    viewCustomerOrders(id) {
      this.$router.push(`/customer/${id}`)
    },

    sortTable(e) {
      const currentId = e.target.id
      switch (currentId) {
        case 'ssn': {
          let sorted = true
          for (let i = 0; i < this.allCustomers.length - 1; i++) {
            if (this.allCustomers[i].ssn.localeCompare(this.allCustomers[i + 1].ssn) === 1) { sorted = false; break }
          }
          this.allCustomers = sorted
            ? [...this.allCustomers].sort((a, b) => b.ssn.localeCompare(a.ssn))
            : [...this.allCustomers].sort((a, b) => a.ssn.localeCompare(b.ssn))
          this.ssnArrow = sorted ? faSortUp : faSortDown
          break
        }
        case 'email': {
          let sorted = true
          for (let i = 0; i < this.allCustomers.length - 1; i++) {
            if (this.allCustomers[i].email.localeCompare(this.allCustomers[i + 1].email) === 1) { sorted = false; break }
          }
          this.allCustomers = sorted
            ? [...this.allCustomers].sort((a, b) => b.email.localeCompare(a.email))
            : [...this.allCustomers].sort((a, b) => a.email.localeCompare(b.email))
          this.emailArrow = sorted ? faSortUp : faSortDown
          break
        }
        case 'lName': {
          let sorted = true
          for (let i = 0; i < this.allCustomers.length - 1; i++) {
            if (this.allCustomers[i].lName.localeCompare(this.allCustomers[i + 1].lName) === 1) { sorted = false; break }
          }
          this.allCustomers = sorted
            ? [...this.allCustomers].sort((a, b) => b.lName.localeCompare(a.lName))
            : [...this.allCustomers].sort((a, b) => a.lName.localeCompare(b.lName))
          this.lNameArrow = sorted ? faSortUp : faSortDown
          break
        }
        case 'numOrders': {
          let sorted = true
          for (let i = 0; i < this.allCustomers.length - 1; i++) {
            if (this.allCustomers[i].ordersByCustomer.length > this.allCustomers[i + 1].ordersByCustomer.length) { sorted = false; break }
          }
          this.allCustomers = sorted
            ? [...this.allCustomers].sort((a, b) => b.ordersByCustomer.length - a.ordersByCustomer.length)
            : [...this.allCustomers].sort((a, b) => a.ordersByCustomer.length - b.ordersByCustomer.length)
          this.numOrdersArrow = sorted ? faSortUp : faSortDown
          break
        }
      }
      this.$router.replace('/customers')
    },
  },
}
</script>
