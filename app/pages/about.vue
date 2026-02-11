<template>
  <div>
    <Navigation />
    
    <main>
      <div class="container">
        <h1>Acerca de este proyecto</h1>
        
        <h2>Tecnologias usadas</h2>
        <p>Este proyecto ha usado las Tecnologias:</p>
        
        <ul>
          <li>
            <strong>Nuxt (Vue - Composition API)</strong> - API moderna de Vue con SSR y generación estática
          </li>
          <li>
            <strong>Pinia</strong> - Para el manejo de estado global con stores, getters y acciones
          </li>
          <li>
            <strong>https://rickandmortyapi.com/api/character</strong> - libreria de personajes de Rick y Morty para mostrar datos dinámicos
          </li>
        
        </ul>

        <h2>Características Implementadas</h2>
        
        <div class="features">
          <div class="feature">
            <h3>Autenticación</h3>
            <p>Inicio de sesión usando Nuxt Auth Middleware.</p>
          </div>
          
          <div class="feature">
            <h3>Gestor de personajes Rick y Morty</h3>
            <p>Visualización de personajes de Rick y Morty desde una API externa.</p>
          </div>
          
          <div class="feature">
            <h3>Gestión de favoritos</h3>
            <p>Permite marcar y desmarcar personajes como favoritos y persistirlos en el almacenamiento local.</p>
          </div>
        </div>

        <h2>Desarrollador</h2>
        
        <p>Este proyecto esta desarrollado por Rubén Girela Castellón, puede encontrarlo en <a href="https://github.com/RubenGiC" target="_blank">GitHub</a></p>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
p {
  font-size: 1rem;
  line-height: 1.6;
  color: #555;
  margin: 1rem 0;
}

ul {
  list-style: disc;
  padding-left: 1.5rem;
}

li {
  padding: 0.5rem 0;
  background: none;
  margin: 0;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

.feature {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem;
  border-radius: 8px;
}

.feature h3 {
  color: white;
  margin-top: 0;
}

.feature p {
  color: rgba(255, 255, 255, 0.9);
  margin: 0.5rem 0 0 0;
}
</style>
