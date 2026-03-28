import axios from 'axios'

class CustomerService {
  getAllCustomers(bearerToken) {
    const config = { headers: { Authorization: `Bearer ${bearerToken}` } }
    return axios.get('http://localhost:9090/api/v1/customers', config)
  }
}

export default new CustomerService()
