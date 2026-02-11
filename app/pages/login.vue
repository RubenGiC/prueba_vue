<template>
  <div class="container">
    <h1>Iniciar sesión</h1>

    <form @submit.prevent="handleSubmit" class="form">
      <div class="form-group">
        <label for="email">Email</label>
        <input
          id="email"
          v-model="email"
          type="email"
          placeholder="tu@ejemplo.com"
        />

        <p v-if="emailError" class="error">{{ emailError }}</p>
      </div>

      <div class="form-group">
        <label for="password">Contraseña</label>
        <input
          id="password"
          v-model="password"
          type="password"
          placeholder="********"
        />

        <p v-if="passwordError" class="error">{{ passwordError }}</p>
      </div>

      <button type="submit">Entrar</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { useLoginView } from '~/composables/useLoginView'

const { email, password, emailError, passwordError, handleSubmit } = useLoginView()
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: 2rem auto;
}

.form-group {
  margin-bottom: 1rem;
}

.error {
  color: red;
  margin-top: 0.3rem;
  font-size: 0.9rem;
}
</style>
