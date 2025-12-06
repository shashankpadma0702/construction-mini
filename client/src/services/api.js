// client/src/services/api.js
import axios from "axios";

// For dev: backend on localhost
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export default api;
