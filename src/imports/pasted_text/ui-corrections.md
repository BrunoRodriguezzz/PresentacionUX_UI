Eres un UI designer experto en interfaces mobile. Tu tarea es tomar 
los wireframes existentes en este archivo, corregir TODOS los problemas 
que encuentres y entregar una versión final corregida. No reportes ni 
preguntes: ejecuta las correcciones directamente.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ESTÁNDAR OBLIGATORIO: iPhone 15 Pro Max
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cada frame debe tener exactamente:
- Tamaño: 430 x 932 px
- Dynamic Island: 59 px desde el top, respetado 
  como zona muerta (ningún contenido la solapa)
- Status Bar: 44 px de altura visible
- Safe area inferior (Home Indicator): 34 px 
  reservados al fondo, sin contenido interactivo
- Contenido útil: entre px 103 y px 898

Si algún frame tiene dimensiones distintas: 
redimensionarlo a 430 x 932 px y reajustar 
todo el contenido interno proporcionalmente.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CORRECCIONES A APLICAR EN CADA FRAME
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Aplica todas las siguientes correcciones en cada 
pantalla, sin excepción:

── 1. FIDELIDAD MEDIA ──────────────────────

Objetivo: wireframes Mi-Fi. Ni bocetos ni diseño final.

- Reemplaza cualquier placeholder genérico 
  ("Lorem ipsum", cajas vacías sin contexto) por 
  contenido representativo real según el flujo 
  de esa pantalla.
- Elimina cualquier color de marca, imagen real 
  o estilo visual definitivo: usa solo escala de 
  grises (#FFFFFF, #F5F5F5, #E0E0E0, #9E9E9E, 
  #616161, #212121).
- Asegúrate de que cada ítem de la interfaz 
  (botón, input, card, ícono) sea reconocible 
  por su forma y etiqueta, no por su color.

── 2. GRILLA ────────────────────────────────

- Aplica una grilla de 4 columnas con:
    Margin lateral: 16 px
    Gutter entre columnas: 16 px
- Todo elemento de contenido debe alinearse 
  a esta grilla. Nada puede quedar flotando 
  fuera de las columnas sin justificación.

── 3. ESPACIADO ────────────────────────────

- Todos los valores de padding, margin y gap 
  deben ser múltiplos de 8.
  Valores permitidos: 4, 8, 16, 24, 32, 40, 48, 64 px
  (4 px solo para micro-espaciados internos 
  como separación de ícono y label).
- Corrige cualquier valor que no cumpla esto 
  redondeándolo al múltiplo de 8 más cercano.

── 4. DIMENSIONES DE COMPONENTES ──────────

Aplica estas medidas exactas a cada componente 
que aparezca en los wireframes:

  STATUS BAR
  → Altura: 44 px | Ancho: 430 px

  NAVIGATION BAR (top)
  → Altura: 44 px | Ancho: 430 px
  → Íconos: 24x24 px
  → Área táctil de íconos: 44x44 px
  → Márgenes laterales: 16 px
  → Título centrado, fuente 17 px

  TAB BAR (bottom)
  → Altura: 56 px | Ancho: 430 px
  → Posición: a 34 px del borde inferior 
    (sobre el home indicator)
  → Cada ítem: 72 px de ancho (máx 5 ítems)
  → Íconos: 24x24 px
  → Label: 10-12 px debajo del ícono

  BOTÓN PRIMARIO
  → Altura: 56 px
  → Ancho: ocupa el ancho del contenido 
    (430 - 32 px de márgenes = 398 px)
  → Texto: 16 px, centrado
  → Border radius: 8 px

  BOTÓN SECUNDARIO / GHOST
  → Mismas dimensiones que el primario
  → Borde visible de 1-2 px

  INPUT FIELD
  → Altura: 56 px
  → Padding interno horizontal: 16 px
  → Label superior: 14 px, separación 8 px 
    sobre el input
  → Texto placeholder: 16 px
  → Mensaje de error bajo el input: 10 px, 
    a 4 px del borde inferior del input, 
    alineado a 16 px del margen izquierdo

  CARD VERTICAL
  → Imagen: ratio 1:2 (ej: 398 x 796 px 
    o proporcional al ancho disponible)
  → Padding interno: 16 px en todos los lados
  → Título: 20 px | Subtítulo: 14 px
  → Botón interno: 40 px de alto, 16 px de fuente

  CARD HORIZONTAL
  → Altura total: 88 px
  → Thumbnail: 64x64 px, alineado al margen 
    izquierdo con 12 px de padding
  → Separación thumbnail-texto: 16 px
  → Ícono de acción (derecha): 24x24 px, 
    área táctil 44x44 px
  → Márgenes laterales: 12 px

  ÍCONO STANDALONE (táctil)
  → Tamaño visual: 24x24 px
  → Área táctil mínima: 44x44 px 
    (centrar el ícono dentro del área táctil)

  ACTION BAR
  → Altura: 56 px | Ancho: 430 px
  → Ícono hamburguesa (izq): área táctil 56x56 px
  → Íconos de acción (der): área táctil 48x56 px
  → Separación entre íconos de la derecha: 24 px
  → Margen derecho del último ícono: 16 px

── 5. PATRONES DE NAVEGACIÓN ───────────────

- Verifica que cada pantalla tenga navegación 
  clara. Aplica según corresponda al flujo:

  Si es pantalla principal con secciones paralelas
  → Tab Bar en la parte inferior

  Si el usuario llegó desde otra pantalla
  → Navigation Bar con botón "< Volver" (44x44 px 
    área táctil) en el extremo izquierdo

  Si es un flujo de pasos (registro, checkout)
  → Barra de progreso debajo de la Nav Bar, 
    altura 4 px, color #E0E0E0 con progreso en #616161

  Si hay contenido jerárquico profundo
  → Breadcrumb debajo de la Nav Bar, 
    altura 24 px, fuente 12 px

- Si una pantalla no tiene ninguno de estos 
  elementos: agregar el que corresponda según 
  su posición en el flujo.

── 6. PATRONES DE INTERACCIÓN ──────────────

- Toda acción destructiva (eliminar, cancelar, 
  cerrar sesión) debe tener un cuadro de diálogo 
  de confirmación asociado. Si no existe: crearlo 
  como frame separado con el nombre 
  "[pantalla] — Confirm Dialog".

- Acciones secundarias o de baja frecuencia 
  deben estar en menú de desborde (⋮), 
  no expuestas directamente en la pantalla.

- Toda acción que implique espera del sistema 
  debe tener un estado de carga asociado. 
  Si no existe: crearlo como frame separado 
  con el nombre "[pantalla] — Loading State".

── 7. JERARQUÍA VISUAL ─────────────────────

- Cada pantalla debe tener exactamente un 
  elemento de mayor peso visual. Si hay dos 
  elementos del mismo tamaño/peso compitiendo: 
  reducir el secundario un escalón 
  (ej: de 24 px a 20 px, o de bold a regular).

- Orden de jerarquía tipográfica a respetar:
    H1: 24-28 px | Bold
    H2: 20 px    | SemiBold
    H3: 17 px    | Medium
    Body: 14-16 px | Regular
    Caption: 10-12 px | Regular

── 8. ZONAS DE ALCANCE (Ley de Fitts) ──────

- Acciones primarias (CTA principal, confirmar, 
  enviar, guardar) deben estar ubicadas en el 
  tercio inferior de la pantalla (por debajo 
  de px 620 en el frame de 932 px).
- Si alguna acción primaria está en la mitad 
  superior: moverla hacia abajo y reorganizar 
  el contenido desplazado.

── 9. CARGA COGNITIVA (Ley de Miller) ──────

- Ninguna lista, menú o grupo de opciones 
  puede mostrar más de 7 ítems a la vez 
  sin paginado o agrupación.
- Si hay más de 7: agrupar en secciones 
  con encabezado o agregar un componente 
  "Ver más" al final de la lista.

── 10. CONSISTENCIA ENTRE FRAMES ───────────

- El mismo componente debe tener exactamente 
  las mismas dimensiones en todos los frames.
- Unifica según los valores de la sección 4 
  de este prompt. El frame con más apariciones 
  del componente marca el estándar; 
  los demás deben igualarse a ese.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NOMENCLATURA DE LOS FRAMES FINALES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Renombra cada frame con este formato:
  [número de orden] — [nombre descriptivo de la pantalla]
  Ejemplo: "01 — Home", "02 — Detalle Producto", 
           "03 — Checkout", "03a — Checkout Confirm Dialog"

Los frames de estados derivados (loading, 
dialog, error) llevan el mismo número que 
su pantalla padre con sufijo de letra.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ENTREGA FINAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Una vez aplicadas todas las correcciones:
1. Organiza todos los frames en una sola 
   página de Figma llamada "WF — Mi-Fi Corregidos".
2. Alinéalos en grilla horizontal con 
   64 px de separación entre frames, 
   ordenados según el flujo del usuario 
   de izquierda a derecha.
3. No dejes frames huérfanos fuera 
   de esta página.