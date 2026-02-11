import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuth } from '~/composables/useAuth'

// Composable para manejar la lógica del navbar
export const navbar = () => {
  const route = useRoute()
  const { init, auth, logout } = useAuth()

  // Inicializar el estado de autenticación al montar el componente
  onMounted(() => init())

  // Para determinar si el usuario está autenticado y obtener su email
  const isAuthenticated = computed(() => !!auth.token)
  const email = computed(() => auth.email)

  // Función para manejar el logout
  const handleLogout = () => logout()

  return {
    route,
    isAuthenticated,
    email,
    handleLogout
  }
}
