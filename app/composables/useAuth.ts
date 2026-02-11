import { useAuthStore } from '../stores/auth'
import { navigateTo } from '#app'

// Expresión regular simple para validar el formato del correo electrónico
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Composable para manejar la autenticación
export const useAuth = () => {
  const auth = useAuthStore()

  // Función para validar el correo y la contraseña
  const validate = (email: string, password: string) => {
    const errors: { email?: string; password?: string } = {}

    if (!emailRegex.test(email)) {
      errors.email = 'El correo no es válido'
    }

    if (!password || password.length <= 6) {
      errors.password = 'La contraseña debe tener más de 6 caracteres'
    }

    if (Object.keys(errors).length > 0) {
      return { ok: false, errors }
    }

    return { ok: true }
  }

  const login = (email: string, password: string) => {
    const res = validate(email, password)
    if (!res.ok) return res

    // Simulación de generación de token (en un caso real, esto vendría del backend)
    const token = btoa(`${email}:${Date.now()}`)
    auth.setToken(token)
    auth.setEmail(email)

    navigateTo('/')
    return { ok: true }
  }

  // Función para cerrar sesión
  const logout = () => {
    auth.logout()
    if (process.client) navigateTo('/login')
  }

  // Función para inicializar el estado de autenticación desde el almacenamiento local
  const init = () => {
    auth.initFromStorage()
  }

  return {
    login,
    logout,
    init,
    auth
  }
}