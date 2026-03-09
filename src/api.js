import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api";

export const getCustomers = () => axios.get(`${API_URL}/customers/`);

export const makePayment = (data) =>
  axios.post(`${API_URL}/payments/`, data);

export const getPaymentHistory = (account) =>
  axios.get(`${API_URL}/payments/${account}/`);