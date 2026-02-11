import { defineStore } from 'pinia'

// Store de autenticación para manejar token y email del usuario
export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null as string | null,
    email: null as string | null
  }),

  // Getter para verificar si el usuario está autenticado
  getters: {
    isAuthenticated: (state) => !!state.token
  },

  // Actions para manejar el estado de autenticación y sincronizarlo con el almacenamiento local
  actions: {
    setToken(token: string | null) {
      this.token = token
      if (process.client) {
        if (token) {
          localStorage.setItem('auth_token', token)
        } else {
          localStorage.removeItem('auth_token')
        }
      }
    },
    setEmail(email: string | null) {
      this.email = email
      if (process.client) {
        if (email) {
          localStorage.setItem('auth_email', email)
        } else {
          localStorage.removeItem('auth_email')
        }
      }
    },
    initFromStorage() {
      if (process.client) {
        const token = localStorage.getItem('auth_token')
        const email = localStorage.getItem('auth_email')
        this.token = token
        this.email = email
      }
    },
    logout() {
      this.token = null
      this.email = null
      if (process.client) {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_email')
      }
    }
  }
})
