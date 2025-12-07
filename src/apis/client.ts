import axios from "axios"
const BASE_URL: string = import.meta.env.VITE_REACT_APP_API_URL;

const client = axios.create({
  baseURL: BASE_URL || "http://localhost:3000/api",
  timeout: 10000,
})

export default client