import axios from 'axios'

// Em desenvolvimento, o Vite encaminha /api para o backend (veja vite.config.js).
// Em produção, defina VITE_API_URL com o endereço do backend.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
})

export default api
