// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt'],
  srcDir: 'app/',
  pinia: {
    storeDir: './stores/'
  },
  css: [
    './app/assets/styles/main.css',
    './app/assets/styles/nav.css',
    'bootstrap-icons/font/bootstrap-icons.css'
  ]
})
