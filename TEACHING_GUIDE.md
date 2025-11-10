# 👨‍🏫 Guía Didáctica

---

## 📋 Objetivos de Aprendizaje

Al final de la clase, los estudiantes podrán:

1. ✅ Explicar qué es Islands Architecture y por qué es importante
2. ✅ Diferenciar entre componentes estáticos e interactivos
3. ✅ Elegir la directiva `client:*` correcta para cada caso
4. ✅ Crear una página con Astro que mezcle componentes estáticos e islands
5. ✅ Medir y comparar el performance entre SPA y Astro

---

## 🎯 Plan de Clase (3 horas)

### Módulo 1: Introducción (30 min)

#### 1.1 El Problema de las SPAs (10 min)

**Actividad Práctica:**

1. Abre una SPA popular (ej: Twitter, Facebook)
2. Abre DevTools → Network tab
3. Filtra por JavaScript
4. Muestra cuánto JS se descarga

**Preguntas para la clase:**

- ¿Cuánto JavaScript se descargó?
- ¿Todo ese JavaScript es necesario inmediatamente?
- ¿Qué pasa en conexiones lentas?

**Puntos clave:**

- Las SPAs envían TODO el JavaScript al inicio
- Usuarios en móviles/conexiones lentas sufren
- No todo el JS es necesario inmediatamente

#### 1.2 La Solución: Islands (10 min)

**Dibuja en la pizarra:**

```bash
┌─────────────────────────────┐
│ Header (HTML estático) ⚡    │
├─────────────────────────────┤
│ 🏝️ Barra de búsqueda        │ ← Island
├─────────────────────────────┤
│ Artículo (HTML estático) ⚡  │
├─────────────────────────────┤
│ 🏝️ Comentarios              │ ← Island
├─────────────────────────────┤
│ Footer (HTML estático) ⚡    │
└─────────────────────────────┘
```

**Explicación:**

- La mayoría es HTML estático (⚡ rápido)
- Solo pequeñas "islas" tienen JavaScript
- Cada isla se carga independientemente

#### 1.3 Demo en Vivo (10 min)

1. Abre este proyecto: `npm run dev`
2. Abre DevTools → Network
3. Muestra la diferencia en JS descargado
4. Navega por los componentes explicando cada uno

**Destaca:**

- Solo ~28KB de JS vs ~180KB de una SPA
- Componentes estáticos sin JS
- Islands que se cargan estratégicamente

---

### Módulo 2: Fundamentos de Astro (45 min)

#### 2.1 Estructura de un Proyecto Astro (15 min)

**Muestra la estructura:**

```bash
src/
├── layouts/      → Plantillas (HTML completo)
├── pages/        → Rutas (cada archivo = URL)
└── components/
    ├── astro/    → Componentes estáticos
    └── react/    → Islands interactivas
```

**Ejercicio en vivo:**
Crea un componente Astro simple:

```astro
<!-- src/components/astro/SimpleCard.astro -->
---
interface Props {
  title: string;
}
const { title } = Astro.props;
---

<div class="card">
  <h3>{title}</h3>
</div>

<style>
  .card {
    border: 1px solid #ddd;
    padding: 1rem;
    border-radius: 8px;
  }
</style>
```

**Puntos clave:**

- Frontmatter (---) se ejecuta en el servidor
- HTML/CSS sin JavaScript en el cliente
- Props para reutilización

#### 2.2 Directivas client:* (15 min)

**Tabla en la pizarra:**

| Directiva | Cuándo | Uso |
|-----------|--------|-----|
| `client:load` | Inmediato | Navegación, búsqueda |
| `client:idle` | Cuando pueda | Chat, analytics |
| `client:visible` | Al verlo | Galería, comentarios |

**Demo práctica:**

```astro
<!-- Prueba esto en vivo -->
<Counter client:load />
<Counter client:idle />
<Counter client:visible />
```

Abre DevTools y muestra cuándo se hidrata cada uno.

#### 2.3 Creando una Island (15 min)

**Live coding - Contador simple:**

```tsx
// src/components/react/SimpleCounter.tsx
import { useState } from 'react';

export default function SimpleCounter() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicks: {count}
    </button>
  );
}
```

**Uso:**

```astro
---
import SimpleCounter from '../components/react/SimpleCounter';
---

<SimpleCounter client:load />
```

**Ejercicio para estudiantes:**

1. Crea tu propio contador
2. Usa diferentes directivas
3. Observa cuándo se hidrata en DevTools

---

#### 3.3 Performance Testing (15 min)

**Actividad:**

1. Haz build de tu proyecto: `npm run build`
2. Ejecuta `npm run preview`
3. Abre Lighthouse en DevTools
4. Compara con una SPA

**Métricas a destacar:**

- First Contentful Paint (FCP)
- Time to Interactive (TTI)
- Total Blocking Time (TBT)
- Bundle size

---

## 🎓 Ejercicios Adicionales

### Ejercicio 1: Auditoría de Performance

**Dificultad:** Fácil  
**Tiempo:** 15 min

Toma un sitio existente (puede ser de React) y:

1. Identifica qué partes podrían ser estáticas
2. Identifica qué partes necesitan ser islands
3. Para cada island, decide qué directiva usar
4. Justifica tus decisiones

**Ejemplo de respuesta:**

Sitio: E-commerce

ESTÁTICO:

- Header con logo
- Lista de productos
- Footer con links

ISLANDS:

- Carrito de compras (client:load) → Crítico
- Filtros (client:load) → UX importante
- Reviews (client:visible) → Below the fold
- Chat support (client:idle) → Secundario

### Ejercicio 2: Convertir SPA a Astro

**Dificultad:** Media  
**Tiempo:** 45 min

Toma una mini-app de React y conviértela a Astro:

**Original (Todo React):**

```tsx
function App() {
  return (
    <div>
      <Header />
      <SearchBar />
      <ProductList />
      <Newsletter />
      <Footer />
    </div>
  );
}
```

**Astro Version:**

```astro
---
import Header from './Header.astro';  // Estático
import SearchBar from './SearchBar'; // Island
import ProductList from './ProductList.astro'; // Estático
import Newsletter from './Newsletter'; // Island
import Footer from './Footer.astro'; // Estático
---

<Header />
<SearchBar client:load />
<ProductList />
<Newsletter client:visible />
<Footer />
```

### Ejercicio 3: Debug Performance

**Dificultad:** Media-Alta  
**Tiempo:** 30 min

Dado este código problemático:

```astro
<!-- ❌ Mal uso de islands -->
<Header client:load />
<Hero client:load />
<Card client:load />
<Card client:load />
<Card client:load />
<Newsletter client:load />
<Footer client:load />
```

**Problemas a encontrar:**

1. Todo usa `client:load` (innecesario)
2. Componentes simples no deberían ser islands
3. Newsletter debería ser `client:visible`
4. Footer no necesita JavaScript

**Solución:**

```astro
<!-- ✅ Optimizado -->
<Header />
<Hero />
<Card />
<Card />
<Card />
<Newsletter client:visible />
<Footer />
```
