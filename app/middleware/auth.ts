import { useAuthStore } from '~/stores/auth'

// Middleware para proteger rutas que requieren autenticación
export default defineNuxtRouteMiddleware((to) => {
  if (!to.meta.requiresAuth) return

  const auth = useAuthStore()

  // Si estamos en el cliente y no tenemos token, intentamos cargarlo desde el almacenamiento local
  if (process.client && !auth.token) {
    auth.initFromStorage()
  }

  if (!auth.token) {
    return navigateTo('/login')
  }
})


