<template>
  <div>
    <Navigation />

    <main>
      <div class="container">
        <h1>❤️ Mis Favoritos ({{ fav.count }})</h1>

        <div v-if="favoritesList.length === 0" class="empty">
          No tienes personajes en favoritos.
        </div>

        <div v-else class="grid">
          <article v-for="c in favoritesList" :key="c.id" class="card">
            <div class="card-media">
              <img :src="c.image" :alt="c.name" class="avatar" />

              <button
                class="fav-btn active"
                @click="removeFavorite(c.id)"
                type="button"
                aria-label="Quitar de favoritos"
                title="Quitar de favoritos"
              >
                <i class="bi bi-heart-fill"></i>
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

import { useFavoritesView } from '~/composables/useFavoritesView'

const { fav, favoritesList, removeFavorite, badgeClass } = useFavoritesView()
</script>


<style scoped>
.container {
  max-width: 1100px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.empty {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 12px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
  color: #666;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.card {
  border-radius: 12px;
  overflow: hidden;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
}

.card-media {
  position: relative;
}

.avatar {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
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

  background: rgba(255, 255, 255, 0.95);
  color: #e11d48;
  font-weight: 700;

  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
