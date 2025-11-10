¡Exacto! Astro tiene **3 modos de rendering**:

## 📊 Los 3 Modos de Astro

### 1. **Static (SSG)** - Static Site Generation ⚡
**Este proyecto usa este modo** (es el default)

```javascript
// astro.config.mjs
export default defineConfig({
  // output: 'static' ← Esto es el default (no hace falta ponerlo)
  integrations: [react()],
});
```

**¿Qué hace?**
- Genera **HTML estático** durante el build
- Crea archivos `.html` para cada página
- Se puede hostear en cualquier CDN (Netlify, Vercel, GitHub Pages)
- **Ultra rápido**: todo es HTML puro

**Cuándo usarlo:**
- Blogs
- Marketing sites
- Documentación
- Portfolios
- Landing pages
- **Cualquier contenido que no cambia por usuario**

---

### 2. **Server (SSR)** - Server-Side Rendering 🖥️

```javascript
// astro.config.mjs
export default defineConfig({
  output: 'server', // ← Activa SSR
  adapter: node(), // o vercel(), netlify(), cloudflare()
});
```

**¿Qué hace?**
- Genera HTML **en cada request**
- Necesitas un servidor Node.js corriendo
- Puede acceder a datos en tiempo real
- Cada usuario puede ver contenido diferente

**Cuándo usarlo:**
- Contenido personalizado por usuario
- Datos que cambian constantemente
- Necesitas autenticación
- A/B testing
- Geolocalización

---

### 3. **Hybrid** - Lo Mejor de Ambos 🔀

```javascript
// astro.config.mjs
export default defineConfig({
  output: 'hybrid', // ← Mezcla SSG + SSR
  adapter: vercel(),
});
```

**¿Qué hace?**
- **Por defecto**: genera HTML estático (SSG)
- **Opcionalmente**: algunas rutas usan SSR

```astro
---
// pages/blog/[slug].astro
export const prerender = false; // ← Esta página usa SSR

// pages/about.astro 
// (sin prerender = false) → Esta usa SSG
---
```

**Cuándo usarlo:**
- La mayoría del sitio es estático
- Pero algunas páginas necesitan SSR (ej: dashboard, checkout)

---

## 🎯 Este Proyecto: Static (SSG)

```bash
npm run build
# Genera /dist con HTML estático

npm run preview
# Sirve el HTML estático desde /dist
```

**Resultado del build:**
```
dist/
├── index.html           ← HTML estático
├── _astro/
│   ├── SearchBar.xxx.js
│   ├── ThemeToggle.xxx.js
│   └── ...              ← Solo JS de las islands
└── assets/
```

---

## 📈 Comparación

| Característica | Static (SSG) | Server (SSR) | Hybrid |
|----------------|--------------|--------------|--------|
| **Build time** | ✅ Rápido | N/A | ✅ Parcial |
| **Request time** | ⚡ Instantáneo | 🐢 Variable | 🔀 Mixto |
| **Hosting** | 💰 Barato (CDN) | 💰💰 Caro (servidor) | 💰💰 Medio |
| **Escalabilidad** | 🚀 Infinita | 📊 Limitada | 🔀 Mixta |
| **Datos dinámicos** | ❌ Solo client | ✅ Sí | ✅ Selectivo |
| **Personalización** | ❌ No | ✅ Sí | ✅ Selectivo |

---

## 🔄 Cómo Cambiar el Modo

Si quisieras cambiar este proyecto a SSR:

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import node from '@astrojs/node'; // Agregar adapter

export default defineConfig({
  output: 'server', // ← Cambiar a server
  adapter: node({ mode: 'standalone' }),
  integrations: [react()],
});
```

Luego necesitarías:
```bash
npm install @astrojs/node

# Build crea un servidor Node
npm run build

# Preview ahora es un servidor SSR
npm run preview
```

---

## 💡 ¿Cuál Usar?

**Usa Static (SSG) si:**
- ✅ El contenido es igual para todos
- ✅ Quieres máximo performance
- ✅ Quieres hosting barato
- ✅ No necesitas autenticación
- ✅ **Este proyecto → 95% de casos**

**Usa Server (SSR) si:**
- ✅ Contenido personalizado por usuario
- ✅ Dashboard con datos en tiempo real
- ✅ E-commerce con stock dinámico
- ✅ Autenticación compleja

**Usa Hybrid si:**
- ✅ Mayoría del sitio es estático
- ✅ Pero algunas páginas necesitan SSR
- ✅ Ejemplo: Blog (static) + Dashboard (SSR)

---

## 🎯 Para Este Proyecto Educativo

**Static (SSG) es perfecto porque:**
1. ⚡ Performance máximo para demostrar
2. 🎓 Más fácil de entender para principiantes
3. 💰 Se puede hostear gratis
4. 🚀 Deploy simple (solo HTML)
5. 📊 Lighthouse scores altos

Si quieres **practicar SSR**, podrías agregar:
- Una página de perfil de usuario
- Un dashboard con datos en tiempo real
- API routes dinámicas
