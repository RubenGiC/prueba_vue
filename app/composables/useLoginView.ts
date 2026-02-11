import { ref, onMounted } from 'vue'
import { navigateTo } from '#app'
import { useAuth } from '~/composables/useAuth'

// Composable para manejar la vista de login
export const useLoginView = () => {
  const email = ref('')
  const password = ref('')

  const emailError = ref<string | null>(null)
  const passwordError = ref<string | null>(null)

  const { login, init, auth } = useAuth()

  // Al montar el componente, inicializamos el estado de autenticación y redirigimos si ya está autenticado
  onMounted(() => {
    init()
    if (auth.isAuthenticated) {
      navigateTo('/')
    }
  })

  // Función para manejar el envío del formulario de login
  const handleSubmit = () => {
    emailError.value = null
    passwordError.value = null

    const res = login(email.value.trim(), password.value)

    if (!res.ok) {
      emailError.value = res.errors?.email || null
      passwordError.value = res.errors?.password || null
    }
  }

  return {
    email,
    password,
    emailError,
    passwordError,
    handleSubmit
  }
}
