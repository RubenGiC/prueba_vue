# 🚀 Guía de Configuración - Vue.js + Nuxt + Pinia

## ✅ Estado del Proyecto

El proyecto está completamente configurado y listo para usar. Todas las dependencias han sido instaladas.

## 📋 Lo que se incluyó

✅ **Nuxt 3** - Framework base  
✅ **Vue 3** - Framework JavaScript  
✅ **Pinia** - State Management  
✅ **Git** - Repositorio inicializado  

## 🎯 Próximos pasos

### 1. Iniciar el servidor de desarrollo

**Opción A: Usando VS Code Tasks**
- Presiona `Ctrl+Shift+B` (o `Cmd+Shift+B` en Mac)
- Selecciona "Nuxt Dev Server"
- El servidor iniciará en `http://localhost:3000`

**Opción B: Usando la terminal**
```bash
npm run dev
```

**Opción C: Usando Docker**
Para ello tienes que tener la ultima versión de Docker disponible.
```bash
docker compose --build up -d
```
Con este comando te construira lo contruira y arrrancara los contenedores.

### 2. Abre la aplicación

Una vez que el servidor esté corriendo, abre tu navegador en:
```
http://localhost:3000
```

### 3. Explora la estructura

- **Página principal** - Muestra el dashboard de los personajes de Rick y Morty
- **Página About** - Explicación del proyecto y sobre el creador
- **Página login** - Muestra el inicio de sesión si no ha iniciado sesion
- **Página favourites** - Muestra el dashboard de los personajes favoritos de Rick y Morty

## 📚 Archivos importantes

### Configuración
- **`nuxt.config.ts`** - Configuración de Nuxt, módulos y CSS
- **`package.json`** - Dependencias y scripts
- **`tsconfig.json`** - Configuración de TypeScript

### Stores (Pinia)
- **`app/stores/auth.ts`** - Autenticación
- **`app/stores/favourites.ts`** - Gestión de favoritos

## 🔧 Scripts disponibles

```bash
# Desarrollo
npm run dev        # Inicia servidor de desarrollo

# Producción
npm run build      # Compila para producción
npm run preview    # Vista previa de la compilación
npm run generate   # Genera versión estática

# Utilidad
npm run postinstall # Prepara Nuxt
```

### El puerto 3000 está en uso
```bash
npm run dev -- -p 3001
```

### Actualizar dependencias
```bash
npm update
```

### Limpiar caché de Nuxt
```bash
rm -rf .nuxt
npm run dev
```

### Verificar estructura
```bash
ls -la          # Ver estructura
npm list        # Ver paquetes instalados
```

## 📖 Documentación oficial

- [Nuxt Docs](https://nuxt.com/)
- [Pinia Docs](https://pinia.vuejs.org/)
- [Vue 3 Docs](https://vuejs.org/)
- [TypeScript en Vue](https://vuejs.org/guide/typescript/overview.html)


## 📝 Notas

- El proyecto usa TypeScript
- Los componentes se importan automáticamente
- Las páginas generan rutas automáticamente
- Pinia se carga automáticamente con Nuxt

---