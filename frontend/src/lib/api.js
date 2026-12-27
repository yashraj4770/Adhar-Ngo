import axios from "axios";

// Leave VITE_API_URL empty for same-origin deploys (Vercel rewrite / local Vite proxy).
const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");

const API = axios.create({
  baseURL: `${API_URL}/api`,
});

export default API;
