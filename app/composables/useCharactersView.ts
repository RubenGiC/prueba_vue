import { ref, computed, onMounted } from 'vue'
import { useFavoritesStore } from '~/stores/favorites'

// Definición del tipo Character basado en la API de Rick and Morty
export type Character = {
  id: number
  name: string
  status: 'Alive' | 'Dead' | 'unknown'
  image: string
}

// Tipo para la respuesta de la API
type ApiResponse = {
  info: {
    count: number
    pages: number
    next: string | null
    prev: string | null
  }
  results: Character[]
}

// Composable para manejar la vista de personajes
export const useCharactersView = async () => {
  // favoritos
  const fav = useFavoritesStore()
  onMounted(() => fav.hydrate())

  const isFavorite = (id: number) => fav.has(id)
  const toggleFavorite = (c: Character) => {
    fav.toggle({
      id: c.id,
      name: c.name,
      status: c.status,
      image: c.image
    })
  }

  // búsqueda + paginación
  const search = ref('')
  const page = ref(1)

  const { data, pending, error, refresh } = await useFetch<ApiResponse>(
    () => `https://rickandmortyapi.com/api/character?page=${page.value}`,
    { key: 'rm-characters' }
  )

  const characters = computed(() => data.value?.results ?? [])
  const totalPages = computed(() => data.value?.info.pages ?? 1)

  const filteredCharacters = computed(() => {
    if (!search.value) return characters.value
    return characters.value.filter(c =>
      c.name.toLowerCase().includes(search.value.toLowerCase())
    )
  })

  // Funciones para manejar la paginación
  const nextPage = () => {
    if (page.value < totalPages.value) {
      page.value++
      refresh()
    }
  }

  const prevPage = () => {
    if (page.value > 1) {
      page.value--
      refresh()
    }
  }

  const badgeClass = (status: Character['status']) => {
    if (status === 'Alive') return 'alive'
    if (status === 'Dead') return 'dead'
    return 'unknown'
  }

  return {
    // state
    search,
    page,
    pending,
    error,
    totalPages,
    filteredCharacters,

    // actions
    nextPage,
    prevPage,
    badgeClass,
    isFavorite,
    toggleFavorite,
  }
}
