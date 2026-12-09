# Portfolio 3D — Espacio Interactivo de Proyectos

> Propuesta inicial para la asignatura **Fundamentos de Desarrollo Web** (Opción **C. Portfolio 3D interactivo**).

---

## 1. Idea y finalidad

* **Propuesta elegida:** C. Portfolio 3D interactivo.
* **Nombre provisional:** *Portfolio 3D* (Espacio Interactivo de Proyectos).
* **Concepto:** Un entorno web 3D minimalista y navegable (orientado a una **Maqueta de Ciudad Nocturna** o un **Archipiélago Flotante**, a concretar en el primer boceto visual) donde cada edificio o isla representa un proyecto real o área profesional.
* **Problema o experiencia que aborda:** Los portfolios estáticos tradicionales suelen ser difíciles de recordar y no transmiten la relación entre distintos tipos de proyectos. El espacio 3D aporta exploración visual, jerarquía espacial y transiciones de cámara que guían la atención, sin sacrificar la legibilidad.
* **¿Qué aporta el 3D y cómo accede quien no pueda usarlo?**
  * El 3D actúa como **capa de exploración espacial**, mientras que la lectura del contenido ocurre en un **panel HTML nítido y seleccionable** (nunca texto 3D incómodo).
  * Una **única fuente de datos** (`src/data/projects.ts`) alimenta tanto la escena 3D como una **Vista 2D / Modo lectura accesible**, pensada para dispositivos sin WebGL, preferencia de movimiento reducido (`prefers-reduced-motion`) o navegación exclusiva por teclado y lector de pantalla.

---

## 2. Personas usuarias

| Perfil | Qué busca / Qué podrá hacer |
|---|---|
| **Reclutadores y perfiles técnicos** | Explorar proyectos reales, consultar el stack empleado y acceder a repositorios o demos en pocos clics. |
| **Clientes locales** | Entender soluciones reales (web y móvil) de forma visual e intuitiva sin jerga técnica innecesaria. |
| **Profesorado** | Evaluar la arquitectura, la separación entre datos y renderizado, las decisiones técnicas y el cumplimiento de requisitos. |
| **Personas con restricciones de acceso o hardware** | Consultar exactamente el mismo contenido mediante navegación por teclado (`Tab`/`Enter`) o cambiando a la **Vista 2D accesible**. |

---

## 3. Mínimo viable (MVP)

Cuatro funcionalidades concretas y comprobables:

1. **Escena 3D navegable:** rotar, hacer zoom y desplazar la vista por la escena, además de volver al encuadre inicial mediante un botón de reinicio de cámara.
2. **Interacción con objetos 3D:** cada proyecto tiene un objeto interactivo que cambia su estado visual al pasar el cursor (*hover*) y que, al hacer clic, pasa a estado seleccionado, enfoca la cámara hacia él y abre su ficha de detalle.
3. **Contenido legible para al menos 3 proyectos reales:** panel HTML superpuesto con título, descripción, problema resuelto, tecnologías, estado y enlaces para al menos tres proyectos reales (*Vence*, *Web Padel Reservas* y *Club Fútbol Sala*).
4. **Vista 2D accesible y navegación por teclado:** botón visible para alternar entre escena 3D y Vista 2D con los mismos datos, barra de acceso rápido operable con teclado (`Tab` / `Enter` / `Escape`) y activación automática de modo reducido si WebGL falla o el sistema solicita `prefers-reduced-motion`.

---

## 4. Criterios de aceptación

| Funcionalidad | Cómo se comprobará que funciona |
|---|---|
| **1. Escena 3D navegable** | Al arrastrar con el ratón o gesto táctil la cámara orbita suavemente; con la rueda/pellizco hace zoom dentro de límites definidos; al pulsar *«Vista general»*, la cámara vuelve al encuadre inicial. |
| **2. Interacción 3D** | Al situar el cursor sobre un proyecto 3D, el cursor cambia a puntero y el objeto se resalta (cambio de color/luz o elevación); al hacer clic, el objeto queda marcado como activo, la cámara se desplaza hacia él y se abre el panel lateral con ese proyecto; al cerrar el panel o pulsar *Escape*, el objeto vuelve a su estado normal. |
| **3. Contenido legible (≥ 3 proyectos)** | Al seleccionar cualquiera de los 3+ proyectos, el panel muestra título, resumen, stack, estado y enlaces legibles tanto en escritorio como en móvil (375 px de ancho) sin superponerse de forma ilegible. |
| **4. Acceso alternativo sin 3D** | Pulsando *«Vista 2D»* la escena se oculta/sustituye por una lista estructurada con los mismos proyectos; navegando solo con `Tab`, `Enter` y `Escape` se puede abrir y cerrar cualquier ficha; si `prefers-reduced-motion: reduce` está activo o WebGL no está disponible, se ofrece o carga directamente la Vista 2D sin errores en consola. |

---

## 5. Stack técnico inicial y justificación

* **Vite + TypeScript:** entorno rápido para desarrollo en cliente (*SPA*) y tipado estricto del modelo de datos (`Project`, coordenadas, enlaces).
* **React + Three.js (`@react-three/fiber` + `@react-three/drei`):** permite declarar objetos 3D como componentes y compartir el mismo estado entre el `<canvas>` WebGL y la UI HTML accesible.
* **Tailwind CSS:** maquetación rápida, consistente y responsive del panel de detalle y la Vista 2D.
* **Vitest:** pruebas unitarias sobre la fuente de datos y la lógica de estado/selección.
* **Descartados inicialmente:**
  * *Next.js / Astro:* el SSR no aporta valor a una escena WebGL interactiva y añade complejidad de hidratación.
  * *Spline / Babylon.js:* Spline oculta la lógica bajo un editor propietario; Babylon es más pesado y orientado a videojuegos.

---

## 6. Fuera de alcance y ampliaciones

### Fuera de alcance inicial
* Backend propio, base de datos o autenticación de usuarios.
* Modelos `.glb` pesados de terceros o texturas de alta resolución.
* Editor visual completo de escenas 3D.
* Audio espacial o funciones multijugador.

### Ampliaciones posibles (si queda tiempo tras completar el MVP)
* Carga dinámica de proyectos desde un JSON externo o la API pública de GitHub.
* Mini editor/gestor de proyectos persistido en `localStorage`.
* Selector de iluminación (p. ej. modo día / modo noche) en la escena 3D.

---

## 7. Riesgos e incertidumbres

1. **Rendimiento o falta de WebGL en móviles y portátiles modestos**
   * *Cómo se comprobará pronto:* en el Hito 1, probando la escena mínima navegable en un móvil real y en un navegador con la aceleración por hardware desactivada.
   * *Alternativa simplificada:* usar geometrías *low-poly* procedurales (sin sombras en tiempo real costosas ni postprocesado) y activar el fallback automático a la **Vista 2D**.

2. **Conflicto entre controles 3D (`OrbitControls`), scroll del panel HTML y navegación por teclado**
   * *Cómo se comprobará pronto:* en el Hito 2, probando abrir/cerrar el panel en pantalla táctil estrecha y recorriendo toda la aplicación únicamente con `Tab`, `Enter` y `Escape`.
   * *Alternativa simplificada:* pausar los controles de órbita cuando el panel de detalle esté abierto en móvil y priorizar la barra superior de selección directa por teclado.

---

## 8. Plan por hitos

Seguimiento iterativo para validar riesgos pronto y asegurar un MVP demostrable:

* **Hito 0 — Propuesta inicial (`README.md`)** *(Completado)*
  * Definir alcance, MVP, criterios de aceptación, stack, riesgos y plan por hitos para validar con el profesorado.
* **Hito 1 — Base técnica + prueba temprana de riesgos**
  * Inicializar proyecto Vite + React + TypeScript + R3F + Tailwind + Vitest.
  * Crear la fuente única de datos (`src/data/projects.ts`), la **Vista 2D accesible** y una escena 3D mínima navegable para comprobar rendimiento WebGL en móvil/escritorio.
* **Hito 2 — Interacción 3D ↔ UI**
  * Implementar objetos interactivos (hover y selección), transición suave de cámara hacia el elemento elegido y sincronización con el panel HTML de detalle.
* **Hito 3 — Contenido real, accesibilidad y pulido**
  * Cargar los 3+ proyectos reales (*Vence*, *Web Padel Reservas*, *Club Fútbol Sala*), completar la navegación por teclado (`Tab`/`Enter`/`Escape`), soporte `prefers-reduced-motion` y diseño responsive.
* **Hito 4 — Pruebas y preparación de la defensa**
  * Ejecutar tests en Vitest sobre datos/estado, verificar punto por punto los criterios de aceptación y preparar ejemplos de código propio para la presentación.

