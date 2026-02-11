# Vue.js + Nuxt 3 + Pinia

Una estructura básica y funcional que integra Vue.js 3, Nuxt 3 y Pinia para esta prueba.

## 🚀 Características

- **Vue.js 3** - Framework JavaScript progresivo
- **Nuxt 3** - Framework meta para Vue.js con SSR, routing automático y más
- **Pinia** - State management intuitivo y escalable
- **Composables** - Lógica reutilizable con Vue Composition API
- **Estilos modernos** - CSS global con diseño responsive
- **Routing** - Navegación automática basada en archivos en pages/

## 📁 Estructura del Proyecto

```
prueba_vue/
├── app/
│  ├── assets/                  # Archivos estáticos
│  │   └── styles/
│  │       ├── nav.css          # Estilos navbar
│  │       └── main.css         # Estilos globales
│  ├── components/              # Componentes Vue reutilizables
│  │   └── Navigation.vue       # Navegación
│  ├── composables/            # Composables reutilizables
│  │   ├── navbar.ts             # Composable para el navbar
│  │   ├── useAuth.ts            # Composable para la autenticación
│  │   ├── useCharactersView.ts  # Composable para el dashboard
│  │   ├── useFavorites.ts       # Composable para los favoritos
│  │   └── useLoginView.ts       # Composable para el inicio de sesión
│  ├── middleware/           # Middleware de Nuxt
│  │   └── auth.ts            # Proteccion de las rutas con authenticación (token)
│  ├── pages/                # Páginas automáticas de Nuxt
│  │   ├── index.vue          # Página principal donde muestra el dashboard
│  │   ├── favourites.vue     # Página de personajes favoritos
│  │   ├── login.vue          # Página de inicio de sesión si no ha iniciado sesión
│  │   └── about.vue          # Página acerca de
│  └── stores/               # Stores de Pinia
│      ├── auth.ts            # Store del inicio de sesión
│      └── favorites.ts       # Store de favoritos
├── nuxt.config.ts            # Configuración de Nuxt
├── package.json              # Dependencias del proyecto
└── README.md                 # Este archivo
```

## 🛠️ Instalación

El proyecto ya está configurado. Las dependencias están instaladas, pero si necesitas hacerlo manualmente:

```bash
npm install
```

## 📦 Dependencias

- `nuxt@latest` - Framework Nuxt 3
- `vue@latest` - Vue.js 3
- `pinia@latest` - State management
- `@pinia/nuxt@latest` - Integración de Pinia con Nuxt

## 🚀 Inicio Rápido

### Build para producción

```bash
npm run build
```

### Modo desarrollador

#### Instalación de dependencias

```bash
npm install
```

#### Arranque del proyecto

##### **Opción A: Usando VS Code Tasks**
- Presiona `Ctrl+Shift+B` (o `Cmd+Shift+B` en Mac)
- Selecciona "Nuxt Dev Server"
- El servidor iniciará en `http://localhost:3000`

##### **Opción B: Usando la terminal**
```bash
npm run dev
```

##### **Opción C: Usando Docker**
Para ello tienes que tener la ultima versión de Docker disponible.
```bash
docker compose --build up -d
```

El servidor de desarrollo iniciará en `http://localhost:3000`

## 📚 Recursos Útiles

- [Documentación de Nuxt](https://nuxt.com/)
- [Documentación de Pinia](https://pinia.vuejs.org/)
- [Documentación de Vue 3](https://vuejs.org/)
- [Vue Composition API](https://vuejs.org/guide/extras/composition-api-faq.html)

## 🔧 Configuración

La configuración principal está en `nuxt.config.ts`.

## 📄 Licencia

Libre para uso personal y comercial.

---

# bun
```bash
bun run build
```

¡Disfruta del proyecto con Vue.js, Nuxt y Pinia! 🚀