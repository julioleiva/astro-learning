# 📝 Ejercicios Prácticos - Astro Islands

Estos ejercicios te ayudarán a dominar Astro Islands Architecture. Van desde principiante hasta avanzado.

---

## 🟢 Nivel 1: Principiante

### Ejercicio 1.1: Tu Primer Componente Astro

**Objetivo:** Crear un componente estático simple

**Tarea:**
Crea un componente `ProfileCard.astro` que muestre:

- Nombre
- Profesión  
- Breve descripción
- Avatar (emoji está bien)

**Ejemplo de uso:**

```astro
<ProfileCard 
  name="María García"
  profession="Desarrolladora Web"
  description="Especialista en React y Astro"
  avatar="👩‍💻"
/>
```

**Pista:** Usa `interface Props` para los tipos.

```astro
---
interface Props {
  name: string;
  profession: string;
  description: string;
  avatar: string;
}

const { name, profession, description, avatar } = Astro.props;
---

<div class="profile-card">
  <div class="avatar">{avatar}</div>
  <h3>{name}</h3>
  <p class="profession">{profession}</p>
  <p class="description">{description}</p>
</div>

<style>
  .profile-card {
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 1.5rem;
    text-align: center;
  }
  
  .avatar {
    font-size: 4rem;
    margin-bottom: 1rem;
  }
  
  .profession {
    color: #6b7280;
    font-weight: 600;
  }
  
  .description {
    color: #9ca3af;
  }
</style>
```

---

### Ejercicio 1.2: Tu Primera Island

**Objetivo:** Crear un componente React interactivo

**Tarea:**
Crea un `LightSwitch.tsx` que:

- Muestre un emoji de bombilla (💡 encendida, 🔲 apagada)
- Cambie de estado al hacer click
- Muestre el texto "Encendida" o "Apagada"

**Uso:**

```astro
<LightSwitch client:load />
```

```tsx
import { useState } from 'react';

export default function LightSwitch() {
  const [isOn, setIsOn] = useState(false);
  
  return (
    <button 
      onClick={() => setIsOn(!isOn)}
      style={{
        padding: '2rem',
        fontSize: '2rem',
        border: '2px solid #e5e7eb',
        borderRadius: '8px',
        background: 'white',
        cursor: 'pointer'
      }}
    >
      <div>{isOn ? '💡' : '🔲'}</div>
      <div style={{ fontSize: '1rem' }}>
        {isOn ? 'Encendida' : 'Apagada'}
      </div>
    </button>
  );
}
```

---

### Ejercicio 1.3: Eligiendo Directivas

**Objetivo:** Entender cuándo usar cada directiva

**Tarea:**
Para cada componente, elige la directiva correcta y justifica:

1. **Menú de navegación con dropdown**
   - Directiva: `_______`
   - Por qué: `_______`

2. **Banner de cookies**
   - Directiva: `_______`
   - Por qué: `_______`

3. **Galería de fotos al final de la página**
   - Directiva: `_______`
   - Por qué: `_______`

4. **Widget de clima en el sidebar**
   - Directiva: `_______`
   - Por qué: `_______`

5. **Formulario de contacto en el footer**
   - Directiva: `_______`
   - Por qué: `_______`

---

1. **Menú de navegación con dropdown**
   - Directiva: `client:load`
   - Por qué: Navegación crítica, debe estar disponible inmediatamente

2. **Banner de cookies**
   - Directiva: `client:idle`
   - Por qué: Importante pero no urgente, puede esperar

3. **Galería de fotos al final de la página**
   - Directiva: `client:visible`
   - Por qué: Está below the fold, solo cargar si el usuario scrollea

4. **Widget de clima en el sidebar**
   - Directiva: `client:idle`
   - Por qué: Información secundaria, puede cargar cuando el navegador esté libre

5. **Formulario de contacto en el footer**
   - Directiva: `client:visible`
   - Por qué: Al final de la página, solo necesario si el usuario llega ahí

---

## 🟡 Nivel 2: Intermedio

### Ejercicio 2.1: Blog con Búsqueda

**Objetivo:** Combinar componentes estáticos e interactivos

**Tarea:**
Crea una página de blog que tenga:

**Componentes estáticos (Astro):**

- Header con título del blog
- Lista de posts (mock data está bien)
- Footer

**Componentes interactivos (React):**

- Barra de búsqueda que filtre posts (client:load)
- Botón de "Leer más" que expanda el contenido (client:idle)

**Mock data:**

```typescript
const posts = [
  { id: 1, title: "Intro a Astro", excerpt: "Aprende lo básico...", content: "..." },
  { id: 2, title: "React vs Vue", excerpt: "Comparación...", content: "..." },
  { id: 3, title: "CSS Grid", excerpt: "Layout moderno...", content: "..." },
];
```

**Bonus:** Persiste el término de búsqueda en localStorage

---

### Ejercicio 2.2: E-commerce Mini

**Objetivo:** Arquitecturar una aplicación más compleja

**Tarea:**
Diseña (no hace falta implementar todo) un mini e-commerce con:

1. **Lista de productos** (¿Estático o Island? ¿Por qué?)
2. **Filtros de categoría** (¿Qué directiva?)
3. **Carrito de compras** (¿Qué directiva?)
4. **Reviews de productos** (¿Qué directiva?)
5. **Newsletter al final** (¿Qué directiva?)

Para cada uno, justifica:

- Si debe ser Astro (estático) o React (island)
- Si es island, qué directiva usar
- Por qué tomaste esa decisión

---

1. **Lista de productos**
   - Tipo: Astro (estático)
   - Por qué: El listado base es contenido estático, HTML puro

2. **Filtros de categoría**
   - Tipo: React Island
   - Directiva: `client:load`
   - Por qué: Funcionalidad crítica para UX, los usuarios quieren filtrar inmediatamente

3. **Carrito de compras**
   - Tipo: React Island
   - Directiva: `client:load`
   - Por qué: Funcionalidad core del e-commerce, debe estar siempre disponible

4. **Reviews de productos**
   - Tipo: React Island
   - Directiva: `client:visible`
   - Por qué: Generalmente están abajo en la página, solo cargar si el usuario scrollea

5. **Newsletter al final**
   - Tipo: React Island
   - Directiva: `client:visible`
   - Por qué: Al final del footer, solo necesario si el usuario llega ahí

</details>

---

### Ejercicio 2.3: Optimización de Bundle

**Objetivo:** Reducir el tamaño del JavaScript

**Situación inicial:**

```astro
<!-- Página actual: 85KB de JS -->
<Header client:load />
<SearchBar client:load />
<ProductGrid client:load />
<ProductCard client:load />
<ProductCard client:load />
<ProductCard client:load />
<Sidebar client:load />
<Newsletter client:load />
<Footer client:load />
```

**Tarea:**

1. Identifica qué componentes NO necesitan ser islands
2. Para los que sí, elige la mejor directiva
3. Estima la reducción de bundle size

**Meta:** Reducir a <30KB de JavaScript

```astro
<!-- Optimizado: ~25KB de JS -->
<Header />  <!-- Estático: -5KB -->
<SearchBar client:load />  <!-- Mantener: crítico -->
<ProductGrid />  <!-- Estático: solo HTML -15KB -->
<ProductCard />  <!-- Estático: -3KB -->
<ProductCard />  <!-- Estático: -3KB -->
<ProductCard />  <!-- Estático: -3KB -->
<Sidebar client:idle />  <!-- Cambiar a idle: lazy -8KB inicial -->
<Newsletter client:visible />  <!-- Cambiar a visible: lazy -10KB inicial -->
<Footer />  <!-- Estático: -5KB -->
```

**Resultados:**

- JS inicial: ~25KB (70% reducción)
- Header, ProductGrid, Cards, Footer: Ahora estáticos
- Sidebar y Newsletter: Cargan después
- Solo SearchBar es crítico con client:load

</details>

---

## 🔴 Nivel 3: Avanzado

### Ejercicio 3.1: Dashboard Analítico

**Objetivo:** Arquitectura compleja con múltiples islands

**Tarea:**
Diseña e implementa un dashboard que muestre:

1. **Métricas en tiempo real** (usuarios activos, ventas)
2. **Gráficas interactivas** (Chart.js o similar)
3. **Tabla de datos** con sorting y paginación
4. **Filtros de fecha**
5. **Export a CSV**

**Requisitos:**

- Lighthouse score >90
- Time to Interactive <500ms
- Bundle inicial <50KB
- Todas las islands con la directiva óptima

**Preguntas a responder:**

1. ¿Qué partes serán islands y cuáles estáticas?
2. ¿Qué directiva usarás para cada island?
3. ¿Cómo manejarás el estado compartido entre islands?
4. ¿Necesitas server-side rendering o client-side fetch?

---

### Ejercicio 3.2: Sistema de Comentarios

**Objetivo:** Implementar funcionalidad compleja con optimización

**Tarea:**
Crea un sistema de comentarios que incluya:

**Features:**

- Lista de comentarios (puede ser mock data)
- Formulario para agregar comentario
- Respuestas anidadas (threading)
- Likes/dislikes
- Edición y borrado
- Paginación o infinite scroll

**Restricciones:**

- Initial bundle <30KB
- Comentarios deben ser accesibles sin JavaScript (SEO)
- Solo el formulario debe tener JavaScript inicialmente
- Las interacciones (like, reply) pueden cargar después

**Pistas:**

- Considera renderizar comentarios en el servidor (Astro)
- Usa islands solo para interactividad
- Piensa en client:visible para comentarios que no están en viewport

---

### Ejercicio 3.3: Migración SPA → Astro

**Objetivo:** Estrategia de migración real

**Contexto:**
Tienes una SPA de React existente:

- 250KB de JavaScript inicial
- TTI de 2.5 segundos en móvil
- Lighthouse score de 65

La app tiene:

- Landing page con hero y features
- Blog con lista de posts
- Página individual de post con comentarios
- Dashboard de usuario (detrás de login)
- Checkout de e-commerce

**Tarea:**
Diseña una estrategia de migración a Astro:

1. **¿Qué migras primero y por qué?**
2. **¿Qué componentes se vuelven estáticos?**
3. **¿Qué permanece como islands?**
4. **¿Qué mejoras de performance esperas?**
5. **¿Qué desafíos prevés?**

**Entregable:**
Un documento de arquitectura que explique:

- Fases de la migración (priorizadas)
- Decisiones técnicas para cada página
- Mapa de componentes (estático vs island)
- Timeline estimado
- Métricas de éxito

---

## 📊 Auto-evaluación

Después de cada ejercicio, pregúntate:

1. ✅ **¿Funciona correctamente?**
   - Todos los componentes responden como se espera
   - No hay errores en consola

2. ✅ **¿Es performante?**
   - Bundle size razonable
   - Lighthouse score alto
   - TTI rápido

3. ✅ **¿Usé las herramientas correctas?**
   - Componentes estáticos son realmente estáticos
   - Islands solo donde se necesita interactividad
   - Directivas elegidas correctamente

4. ✅ **¿Es mantenible?**
   - Código limpio y organizado
   - Componentes reutilizables
   - Comentarios donde es necesario

5. ✅ **¿Aprendí algo nuevo?**
   - Puedo explicar las decisiones que tomé
   - Entiendo los tradeoffs
   - Sé qué haría diferente la próxima vez

---

## Preguntas frecuentes

**P: Mi island no funciona**
R: Revisa que tengas la directiva `client:*`. Sin ella, el componente se renderiza como HTML estático.

**P: ¿Cuándo usar Astro vs React?**
R: Si no necesitas interactividad (clicks, cambios de estado), usa Astro.

**P: ¿client:load o client:idle?**
R: ¿Es crítico para la primera interacción del usuario? → client:load  
¿Puede esperar un poco? → client:idle

**P: Mi Lighthouse score es bajo**
R: Revisa:

- ¿Estás usando client:load para todo?
- ¿Hay componentes que podrían ser estáticos?
- ¿Las imágenes están optimizadas?

**P: ¿Cómo comparto estado entre islands?**
R: Opciones:

- Nano Stores (recomendado)
- Props (para datos simples)
- localStorage (para persistencia)
- Context (dentro de una island grande)

---

## 🎯 Next Steps

1. **Content Collections** - Para blogs y CMS
2. **SSR & Server Islands** - Rendering en el servidor
3. **View Transitions** - Transiciones entre páginas
4. **Integrations** - Tailwind, MDX, Sitemap, etc.
5. **Testing** - Playwright, Vitest
6. **Deployment** - Netlify, Vercel, Cloudflare
