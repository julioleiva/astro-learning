# ⚡ Quick Start Guide

---

## 🚀 Instalación Rápida

```bash
# 1. Clonar o descargar el proyecto
cd astro-islands-demo

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. Abrir en el navegador
# http://localhost:4321
```

---

## 📝 Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo (puerto 4321)
npm run dev -- --host  # Accesible desde otros dispositivos en la red

# Producción
npm run build        # Genera build optimizado en /dist
npm run preview      # Previsualiza el build (puerto 4321)

# Utilidades
npm run astro --help  # Ver todos los comandos de Astro
```

---

## 📁 Estructura del Proyecto

```bash
astro-islands-demo/
├── src/
│   ├── components/
│   │   ├── astro/           # Componentes estáticos (sin JS)
│   │   │   ├── Hero.astro
│   │   │   ├── Card.astro
│   │   │   └── Footer.astro
│   │   └── react/           # Islands interactivas (con JS)
│   │       ├── SearchBar.tsx
│   │       ├── ThemeToggle.tsx
│   │       ├── LikeButton.tsx
│   │       ├── ChatWidget.tsx
│   │       ├── Newsletter.tsx
│   │       └── ImageGallery.tsx
│   ├── layouts/
│   │   └── BaseLayout.astro  # Layout principal
│   ├── pages/
│   │   └── index.astro       # Página home (ruta /)
│   └── assets/               # Imágenes, fuentes, etc.
├── public/                   # Archivos estáticos
├── README.md                 # Documentación principal
├── TEACHING_GUIDE.md         # Guía para instructores
├── EXERCISES.md              # Ejercicios prácticos
└── package.json
```

---

## 🎯 Cosas que Probar

### 1. Ver las Islands en Acción

```bash
npm run dev
```

Abre DevTools → Network y observa:

- ¿Cuánto JavaScript se descarga?
- ¿Cuándo se cargan los diferentes componentes?
- Compara con una SPA tradicional

### 2. Experimentar con Directivas

Edita `src/pages/index.astro` y prueba cambiar:

```astro
<!-- De esto -->
<SearchBar client:load />

<!-- A esto -->
<SearchBar client:idle />

<!-- O esto -->
<SearchBar client:visible />
```

Observa cómo cambia el comportamiento en DevTools.

### 3. Crear tu Propio Componente

```astro
<!-- src/components/astro/MiComponente.astro -->
---
const { mensaje } = Astro.props;
---

<div class="mi-componente">
  <h3>{mensaje}</h3>
</div>

<style>
  .mi-componente {
    padding: 1rem;
    border: 2px solid blue;
    border-radius: 8px;
  }
</style>
```

Úsalo en `index.astro`:

```astro
---
import MiComponente from '../components/astro/MiComponente.astro';
---

<MiComponente mensaje="¡Hola desde mi componente!" />
```

### 4. Hacer un Build de Producción

```bash
npm run build
npm run preview
```

Abre Lighthouse en DevTools y mide el performance.

---

## 🔍 Troubleshooting

### Problema: "Puerto 4321 ya en uso"

**Solución 1:** Mata el proceso

```bash
# Mac/Linux
lsof -ti:4321 | xargs kill -9
---

### Problema: "Component not rendering"

**Checklist:**

1. ¿Importaste el componente?
2. ¿Tiene la extensión correcta? (.astro, .tsx)
3. ¿Las islands tienen directiva `client:*`?
4. ¿Hay errores en la consola?

**Ejemplo:**

```astro
<!-- ❌ Mal - falta directiva -->
<SearchBar />

<!-- ✅ Bien -->
<SearchBar client:load />
```

---

### Problema: "Styles not applying"

**Causa común:** CSS con alcance limitado

**Solución:** Usa `is:global` si necesitas estilos globales

```astro
<style is:global>
  body {
    margin: 0;
  }
</style>
```

---

### Problema: "Island not interactive"

**Checklist:**

1. ¿Agregaste la directiva `client:*`?
2. ¿El componente exporta un default?
3. ¿React está instalado?
4. ¿Hay errores en consola del navegador?

---

### Problema: Build falla

**Revisa:**

```bash
# Limpia y reinstala
rm -rf node_modules package-lock.json
npm install

# Limpia .astro cache
rm -rf .astro
npm run build
```

---

## 💡 Tips Pro

### 1. Hot Module Replacement (HMR)

Los cambios se reflejan automáticamente. Si algo no funciona:

```bash
# Reinicia el servidor
Ctrl+C
npm run dev
```

### 2. Ver el Output del Build

```bash
npm run build
```

Revisa `/dist` para ver:

- HTML generado
- CSS optimizado
- JavaScript bundleado
- Assets procesados

### 3. Debugging

```astro
---
// En el frontmatter
console.log('SERVER:', Astro.props);
---

<script>
// En el cliente
console.log('CLIENT:', 'Hola');
</script>
```

Recuerda:

- Frontmatter → Terminal
- Script tags → DevTools

### 4. TypeScript Errors

```bash
# Verifica tipos sin hacer build
npx astro check
```

### 5. DevTools Performance

1. Abre DevTools
2. Tab "Performance"
3. Graba mientras cargas la página
4. Busca "Long Tasks" (bloques largos)
5. Identifica qué está causando el delay
