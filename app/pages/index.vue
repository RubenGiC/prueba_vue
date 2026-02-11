<template>
  <div>
    <Navigation />

    <main>
      <div class="container">
        <h1>Personajes (Rick & Morty)</h1>

        <!-- Buscador -->
        <input
          v-model="search"
          type="text"
          placeholder="Buscar personaje por nombre..."
          class="search"
        />

        <div v-if="pending">Cargando personajes…</div>
        <div v-else-if="error">Error cargando datos</div>

        <div v-else class="grid">
          <article
            v-for="c in filteredCharacters"
            :key="c.id"
            class="card"
          >
            <div class="card-media">
              <img :src="c.image" :alt="c.name" class="avatar" />

              <button
                class="fav-btn"
                :class="{ active: isFavorite(c.id) }"
                @click="toggleFavorite(c)"
                type="button"
              >
                <i :class="isFavorite(c.id) ? 'bi bi-heart-fill' : 'bi bi-heart'"></i>
              </button>

            </div>

            <div class="card-body">
              <h3 class="name">{{ c.name }}</h3>

              <p class="status">
                Estado:
                <span :class="['badge', badgeClass(c.status)]">
                  {{ c.status }}
                </span>
              </p>
            </div>
          </article>


          <h3 id="no-results" v-if="filteredCharacters.length === 0">
            No se encontraron personajes.
          </h3>
        </div>
        <div class="pagination" v-if="!pending && !error">
          <button @click="prevPage" :disabled="page === 1">
            ⬅ Anterior
          </button>

          <span>Página {{ page }} de {{ totalPages }}</span>

          <button class="mar-lef-but" @click="nextPage" :disabled="page === totalPages">
            Siguiente ➡
          </button>
        </div>

      </div>
    </main>
  </div>
</template>
<script setup lang="ts">
definePageMeta({
  middleware: ['auth'],
  requiresAuth: true
})

import { useCharactersView } from '~/composables/useCharactersView'

const {
  search,
  page,
  pending,
  error,
  totalPages,
  filteredCharacters,
  nextPage,
  prevPage,
  badgeClass,
  isFavorite,
  toggleFavorite
} = await useCharactersView()
</script>

<style scoped>

.card-media {
  position: relative;
}

.fav-btn {
  position: absolute;
  top: 10px;
  right: 10px;

  width: 38px;
  height: 38px;
  border-radius: 999px;
  border: none;
  cursor: pointer;

  font-size: 18px;
  line-height: 1;

  background: rgba(255, 255, 255, 0.9);
  color: #444;

  display: flex;
  align-items: center;
  justify-content: center;
}

.fav-btn.active {
  background: rgba(255, 255, 255, 0.95);
  color: #e11d48;
  font-weight: 700;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
}

.pagination button {
  padding: 0.6rem 1rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background: #4f46e5;
  color: white;
  font-weight: 500;
}

.pagination button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}


.mar-lef-but{
  margin-left:5px;
}

#no-results {
  grid-column: 1 / -1;   /* <-- ocupa todas las columnas */
  text-align: center;
  margin: 2rem 0;
  width: 100%;
  color: #666;
}

.container {
  max-width: 1100px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.search {
  width: 100%;
  padding: 0.7rem;
  margin: 1rem 0 1.5rem 0;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 1rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
}

.card {
  border-radius: 12px;
  overflow: hidden;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
}

.avatar {
  width: 100%;
  height: 220px;
  object-fit: cover;
}

.card-body {
  padding: 1rem;
}

.name {
  margin-bottom: 0.5rem;
}

.badge {
  display: inline-block;
  margin-left: 0.4rem;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.85rem;
}

.badge.alive { background: rgba(0, 200, 0, 0.3); }
.badge.dead { background: rgba(200, 0, 0, 0.3); }
.badge.unknown { background: rgba(120, 120, 120, 0.3); }
</style>
