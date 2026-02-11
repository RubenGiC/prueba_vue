import { computed, onMounted } from 'vue'
import { useFavoritesStore } from '~/stores/favorites'

// Composable para manejar la vista de favoritos
export const useFavoritesView = () => {
  const fav = useFavoritesStore()

  onMounted(() => {
    fav.hydrate()
  })

  const favoritesList = computed(() => fav.list)

  const removeFavorite = (id: number) => fav.remove(id)

  const badgeClass = (status: 'Alive' | 'Dead' | 'unknown') => {
    if (status === 'Alive') return 'alive'
    if (status === 'Dead') return 'dead'
    return 'unknown'
  }

  return {
    fav,
    favoritesList,
    removeFavorite,
    badgeClass
  }
}
