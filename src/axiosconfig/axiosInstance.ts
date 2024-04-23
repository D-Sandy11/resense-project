import axios from "axios";

import { API_URL, API_VERSION } from "@/utils/constants/apiConstants";

export const baseHeaders = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

const axiosInstance = axios.create({
  baseURL: `${API_URL}${API_VERSION}`,
  headers: baseHeaders,
});

export default axiosInstance;
