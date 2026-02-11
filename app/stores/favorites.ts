import { defineStore } from 'pinia'

// Definición del tipo para los personajes favoritos
export type FavoriteCharacter = {
  id: number
  name: string
  status: 'Alive' | 'Dead' | 'unknown'
  image: string
}

const FAVORITES_KEY = 'rm_favorites'

// Store para manejar los personajes favoritos
export const useFavoritesStore = defineStore('favorites', {
  // El estado se define como un objeto con una propiedad `items` que es un diccionario de personajes favoritos, 
  // indexado por su ID, y una bandera `hydrated` para evitar múltiples cargas desde localStorage
  state: () => ({
    items: {} as Record<number, FavoriteCharacter>,
    hydrated: false
  }),

  // Getters para obtener la lista de favoritos, verificar si un personaje es favorito y contar el total de favoritos
  getters: {
    list: (s) => Object.values(s.items),
    has: (s) => (id: number) => !!s.items[id],
    count: (s) => Object.keys(s.items).length
  },

  actions: {
    // Acción para cargar los favoritos desde localStorage, solo se ejecuta una vez gracias a la bandera `hydrated`
    hydrate() {
      if (this.hydrated) return
      this.hydrated = true

      if (!process.client) return

      const raw = localStorage.getItem(FAVORITES_KEY)
      if (!raw) return

      try {
        this.items = JSON.parse(raw) || {}
      } catch {
        this.items = {}
      }
    },

    // Acción para guardar los favoritos en localStorage
    persist() {
      if (!process.client) return
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(this.items))
    },

    // Acción para alternar un personaje en favoritos, si ya está lo elimina, si no lo agrega
    toggle(c: FavoriteCharacter) {
      this.hydrate()

      if (this.items[c.id]) {
        delete this.items[c.id]
      } else {
        this.items[c.id] = c
      }

      this.persist()
    },

    // Acción para eliminar un personaje de favoritos por su ID
    remove(id: number) {
      this.hydrate()
      delete this.items[id]
      this.persist()
    },

    // Acción para limpiar todos los favoritos
    clear() {
      this.items = {}
      this.persist()
    }
  }
})
