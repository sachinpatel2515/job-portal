
import axios from "axios";

import {
  API_CONFIG,
} from "../config/apiConfig.js";

const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,

  timeout: API_CONFIG.timeout,

  withCredentials: true,

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export default apiClient;
