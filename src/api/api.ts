import axios from "axios";

const SERVER_URL = "http://localhost:4200/api";

export const server = axios.create({
  baseURL: SERVER_URL,
  headers: { "Content-Type": "application/json" },
});
