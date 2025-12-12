export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3333'

export const apiConfig = {
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
} as const
