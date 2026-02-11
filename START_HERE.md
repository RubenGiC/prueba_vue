# Estructura Basica Vue.js + Nuxt + Pinia

### 📦 Stack Tecnológico

- **Vue 3** - Framework JavaScript progresivo
- **Nuxt 3** - Framework meta con SSR, routing automático y más
- **Pinia** - State management intuitivo y escalable
- **TypeScript** - Tipado estático (opcional)
- **CSS** - Estilos modernos con diseño responsive

### 📁 Estructura del Proyecto

```
prueba_vue/
├── pages/                      # Páginas automáticas (routing)
│   ├── index.vue              # Página principal
│   ├── about.vue              # Acerca de
│   └── examples.vue           # Página de ejemplos
│
├── components/                # Componentes reutilizables
│   ├── Counter.vue            # Contador interactivo
│   ├── UserManager.vue        # CRUD de usuarios
│   ├── Navigation.vue         # Navegación
│   └── FormExample.vue        # Ejemplo de formulario
│
├── stores/                    # Stores de Pinia
│   ├── counter.ts             # Store del contador
│   ├── user.ts                # Store de usuarios
│   └── product.example.ts     # Ejemplo de store
│
├── composables/               # Lógica reutilizable
│   ├── useCounter.ts          # Composable del contador
│   └── useUser.ts             # Composable de usuarios
│
├── assets/                    # Archivos estáticos
│   └── styles/
│       └── main.css           # Estilos globales
│
├── .vscode/
│   └── tasks.json             # Tasks de VS Code
│
├── nuxt.config.ts             # Configuración de Nuxt
├── tsconfig.json              # Configuración TypeScript
├── package.json               # Dependencias
├── README.md                  # Documentación
├── SETUP.md                   # Guía de setup
└── THIS_FILE.md              # Este archivo
```

### 🚀 Para Empezar

#### 1️⃣ Abre la terminal y navega al proyecto

```bash
cd /home/user/prueba_vue
```

#### 2️⃣ Inicia el servidor de desarrollo

**Opción A: Con VS Code Tasks (recomendado)**
- Presiona `Ctrl+Shift+B` (Windows/Linux) o `Cmd+Shift+B` (Mac)
- Se ejecutará automáticamente "Nuxt Dev Server"
- Verás el mensaje "Ready in X ms" cuando esté listo

**Opción B: Desde la terminal**
```bash
npm run dev
```

#### 3️⃣ Abre en el navegador

```
http://localhost:3000
```

### 📚 Características Implementadas

#### ✅ Contador (Estado Global con Pinia)
- Incrementar/Decrementar
- Reset
- Input para valor custom
- Getters: `doubleCount`, `isPositive`

#### ✅ Gestor de Usuarios (CRUD)
- Agregar usuarios
- Listar usuarios
- Eliminar usuarios
- Limpiar lista

#### ✅ Routing Automático
- `/` → Página principal
- `/about` → Información del proyecto
- `/examples` → Página con ejemplos

#### ✅ Composables Reutilizables
- `useCounter()` - Lógica del contador
- `useUser()` - Lógica de usuarios

#### ✅ Sistema de Diseño
- Colores: Gradiente morado/azul
- Responsive: Desktop, tablet, móvil
- Animaciones: Transiciones suaves

### 💻 Comandos Disponibles

```bash
npm run dev        # Iniciar servidor de desarrollo
npm run build      # Compilar para producción
npm run preview    # Ver compilación de producción
npm run generate   # Generar versión estática
```

### 📖 Archivos de Documentación

- **README.md** - Documentación completa del proyecto
- **SETUP.md** - Guía de configuración y troubleshooting
- **Ejemplos** - Archivos `.example.ts` y componentes de ejemplo

### 🔧 Cómo Usar Pinia

#### En un Componente Vue

```typescript
import { useCounterStore } from '~/stores/counter'

const counterStore = useCounterStore()
console.log(counterStore.count)      // Acceder estado
counterStore.increment()              // Ejecutar acción
```

#### Con Composables

```typescript
import { useCounter } from '~/composables/useCounter'

const { count, increment } = useCounter()
```

### 🎨 Personalización

#### Cambiar colores principales
Edita `assets/styles/main.css` línea ~6:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

#### Agregar un nuevo Store
1. Crea `stores/mistore.ts`
2. Define estado, getters y acciones
3. Importa en componentes con `useMyStore()`

#### Agregar una nueva Página
1. Crea `pages/mipage.vue`
2. ¡El routing se genera automáticamente!
3. Accede a `/mipage`

### 🚀 Próximas Mejoras

Sugerencias para expandir el proyecto:

- **API Integration** - Conectar con backend
- **Autenticación** - Login/Register/Logout
- **Base de Datos** - Firebase, MongoDB, etc.
- **Testing** - Vitest + Vue Test Utils
- **Validación** - Vee-validate o Zod
- **UI Library** - TailwindCSS, Shadcn, etc.
- **Animaciones** - Framer Motion, GSAP

### 📚 Enlaces Útiles

- [Documentación Nuxt](https://nuxt.com/)
- [Documentación Pinia](https://pinia.vuejs.org/)
- [Documentación Vue 3](https://vuejs.org/)
- [Vue Composition API](https://vuejs.org/guide/extras/composition-api-faq.html)

### ⚡ Tips Productivos

```bash
# Actualizar dependencias
npm update

# Limpiar cache de Nuxt
rm -rf .nuxt && npm run dev

# Usar puerto diferente
npm run dev -- -p 3001

# Modo producción
npm run build && npm run preview
```

### 🤔 ¿Problemas?

Consulta **SETUP.md** para:
- Solución de problemas comunes
- Explicación de carpetas
- Ejemplos de código
- Configuración avanzada

### 📝 Notas Importantes

✓ El proyecto usa TypeScript (pero es opcional)  
✓ Los componentes se auto-importan  
✓ El routing se genera automáticamente  
✓ Pinia está preconfigurado  
✓ Los estilos son globales  
✓ Git está inicializado  

---

## 🎉 Resumen lanzamiento

1. Ejecutar `npm run dev`
2. Abrir `http://localhost:3000`
3. ¡Comenzar a usarlo!
