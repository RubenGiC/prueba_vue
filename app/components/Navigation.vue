<template>
  <nav class="navigation">
    <NuxtLink to="/about" class="nav-link" :class="{ active: route.path === '/about' }">Acerca de</NuxtLink>

    <div class="spacer" />

    <div class="auth-actions">
      <template v-if="isAuthenticated">
        <NuxtLink to="/" class="nav-link">Dashboard</NuxtLink>
        <NuxtLink to="/favorites" class="nav-link">Favoritos</NuxtLink>

        <button class="nav-link logout" @click="handleLogout">Cerrar sesión</button>
      </template>
      <template v-else>
        <NuxtLink to="/login" class="nav-link">Entrar</NuxtLink>
      </template>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { navbar } from '~/composables/navbar'

const { route, isAuthenticated, handleLogout } = navbar()
</script>