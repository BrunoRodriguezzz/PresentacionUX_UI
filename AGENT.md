# Plan de Ejecución - Presentación Interactiva

Este documento detalla el plan y las acciones realizadas para crear una presentación interactiva de la interfaz gráfica del proyecto.

## Objetivo
Crear una serie de diapositivas que permitan visualizar y navegar por las pantallas de la aplicación de forma interactiva.

## Plan
1. **Investigación y Análisis**: Analizar la estructura actual del proyecto (React + Vite + Tailwind) para integrar las diapositivas sin romper la funcionalidad existente.
2. **Selección de Herramientas**: Utilizar una solución que permita embeber componentes de React vivos. Dado que ya estamos en un entorno React, una implementación personalizada o una librería ligera como `framer-motion` para transiciones sería ideal.
3. **Implementación de la Estructura de Slides**:
    - Crear un componente `Presentation.tsx`.
    - Definir un conjunto de diapositivas que incluyan las pantallas principales (`Home`, `Recetas`, `DetalleReceta`, etc.).
4. **Integración de Rutas**: Añadir la ruta `/presentation` a `src/app/routes.tsx`.
5. **Estilización**: Asegurar que las diapositivas tengan un diseño profesional y acorde a la estética del proyecto.

## Acciones Realizadas
- [x] Creación de `AGENT.md`.
- [x] Análisis de `package.json` y `routes.tsx`.
- [x] Creación del componente de presentación `Presentation.tsx` con soporte para animaciones `motion`.
- [x] Configuración de la ruta `/presentacion` en el enrutador principal.
- [x] Implementación de `MockApp` para permitir navegación interactiva dentro de las diapositivas.
- [x] Pulido visual del marco del teléfono y las transiciones.
- [x] **Eliminación de barras de scroll**: Se ocultó la barra de scroll global del body mediante un hook `useEffect` y se añadió `select-none` para mejorar la experiencia de presentación.
- [x] **Ocultar scrollbars en simulador**: Se añadieron reglas CSS específicas para ocultar todas las barras de scroll del navegador dentro del simulador móvil en la presentación, manteniendo la capacidad de desplazamiento pero con aspecto nativo.
- [x] **Implementación de Paleta de Colores**: Se definieron variables de CSS variables en `:root` y se mapearon a `@theme inline` en `theme.css`. Se aplicó una capa de anulación (`@layer utilities`) para migrar la app automáticamente a la paleta sin romper la estructura de utilidades preexistente.
- [x] **Diapositivas del Sistema Visual**: Se diseñaron y añadieron 3 diapositivas explicativas sobre el sistema visual (Paleta Bosque & Tierra, Tipografía y Lectura, Controles y Margen) que se intercalan lógicamente tras el Panel Principal, cada una respaldada e ilustrada por la vista del simulador en la sección correspondiente.
- [x] **Limpieza de sintaxis**: Se corrigieron errores de etiquetas duplicadas y mal cerradas al final del archivo.

## Paleta de Colores Oficial ("Bosque & Tierra")

Hemos implementado e integrado la paleta de colores en `src/styles/theme.css` bajo Tailwind CSS v4, inspirada en tonos de verde bosque y tierra orgánica:

### Colores Primarios y de Base
* **Crema de Lino (`#FAF9F5`)**: Color de fondo principal (`bg-background`), tarjetas (`bg-card`), diálogos y contenedores.
* **Tierra de Arena (`#F0EDE1`)**: Fondos secundarios (`bg-secondary`), botones secundarios y campos de entrada.
* **Musgo de Roca (`#D2DBD0`)**: Bordes de la app (`border-border`), divisores de sección e indicadores neutrales.
* **Cacao Espresso (`#2A1B0E`)**: Color de texto principal (`text-foreground`), cabeceras e íconos principales.

### Colores Complementarios y de Acento
* **Pino Silvestre (`#2C5E43`)**: Verde bosque profundo, utilizado como color primario del tema (`bg-primary`, `text-primary`) para llamadas a la acción principales y estados activos.
* **Hoja de Otoño (`#A86D43`)**: Marrón arcilla/terracota para acentos secundarios (`bg-accent`), botones interactivos alternativos y globos de notificación.
* **Brote de Menta (`#E2EDE4`)**: Menta claro para tags de recetas, porcentajes de coincidencia y realces menores.
* **Bosque Oscuro (`#1A3E29`)**: Para tonos verdes más profundos.

### Colores de Feedback
* **Verde OK (`#488C64`)**: Hojas verdes para confirmaciones y éxitos.
* **Miel de Trigo (`#DCA04C`)**: Tono de miel/trigo para advertencias y valoración de estrellas.
* **Rojo Terracota (`#C24F4F`)**: Tono rojo arcilla para errores y campos críticos.
* **Piedra Azulada (`#5A8296`)**: Azul mineral para avisos generales e información.

## Problemas Encontrados y Correcciones
1. **Error: You cannot render a <Router> inside another <Router>**
    - *Causa*: Se intentó usar un `MemoryRouter` dentro de `Presentation.tsx` mientras esta pantalla ya estaba dentro del `RouterProvider` principal de la app.
    - *Solución*: Se modificó `App.tsx` para renderizar `Presentation` de forma independiente cuando la ruta es `/presentacion`, evitando la anidación de contextos de enrutamiento.
2. **Pantalla en blanco al cambiar de diapositiva**
    - *Causa*: Conflicto con `AnimatePresence` en modo `wait` y el ciclo de vida de `MemoryRouter`.
    - *Solución*: Se cambió a modo de transición paralela y se ajustó el layout con posicionamiento absoluto para mayor fluidez.
3. **Inconsistencia de Nomenclatura**
    - *Causa*: El archivo `REstriccionesFamiliares.tsx` tenía una 'E' mayúscula inconsistente.
    - *Solución*: Se renombró el archivo a `RestriccionesFamiliares.tsx` y se actualizaron todas las referencias en el código.
4. **Error de sintaxis (Unexpected token)**
    - *Causa*: Duplicación accidental de bloques de cierre al final de `Presentation.tsx` durante una edición.
    - *Solución*: Limpieza manual del archivo para asegurar un cierre de componentes limpio.

