# Prompt para Codex — FlowKit Prototipo 1

## Tu misión

Construir un prototipo funcional de alta fidelidad de **FlowKit** — un panel de admin privado para gestión del ciclo de vida completo de talleres terapéuticos. Este prototipo es un mockup navegable, no una app real: no hay backend, no hay base de datos, no se mandan mensajes reales. Todo funciona con datos simulados hardcodeados en JavaScript.

El objetivo es que el dueño del producto pueda navegar, usar, y evaluar cada módulo como si fuera la app real, para validar diseño y flujos antes de construir el backend.

---

## Documentación de referencia OBLIGATORIA

Antes de escribir una sola línea, lee estos dos archivos completos. Son la fuente de verdad del producto:

- `../AUDIT-PARA-V2.md` — arquitectura, módulos, decisiones de producto, flujo inteligente completo, schema de datos
- `../GOLDEN-JOURNEYS.md` — las 8 épicas del negocio, flujos de extremo a extremo, estados de cada entidad, edge cases

No inventes funcionalidades. No simplifiques flows que están especificados. Si algo no está claro, lee el documento de nuevo antes de decidir.

---

## Stack del prototipo

- HTML5 + CSS3 + JavaScript vanilla (sin frameworks, sin bundlers, sin npm)
- Un archivo `design-system.css` compartido por todas las páginas
- Un archivo `mock-data.js` con todos los datos simulados (leads, talleres, conversaciones, etc.)
- Un archivo `router.js` para navegación entre módulos sin recargar página (SPA simulada)
- Archivos HTML por módulo: `index.html`, `conversations.html`, `crm.html`, `workshops.html`, `workshops-enrollments.html`, `workshops-attendance.html`, `finance.html`, `insights.html`, `chatbot.html`, `settings.html`
- Sin dependencias externas excepto: Chart.js (CDN) para gráficos de Insights, y una icon library ligera (Lucide Icons via CDN)

---

## Estructura de archivos

```
prototipo1/
  index.html                   ← Dashboard / punto de entrada
  conversations.html           ← Módulo de conversaciones (inbox) — PRIORIDAD 1
  crm.html                     ← CRM de leads (incluye Nurture)
  workshops.html               ← Workshops — lista y creación de talleres
  workshops-enrollments.html   ← Workshops > Inscripciones
  workshops-attendance.html    ← Workshops > Asistencia (sub-app móvil)
  finance.html                 ← Finanzas
  insights.html                ← Insights y analytics
  chatbot.html                 ← Editor del embudo (burbujas) — PRIORIDAD 2
  settings.html                ← Configuraciones
  design-system.css            ← Variables, tipografía, componentes base
  mock-data.js                 ← Datos simulados realistas
  router.js                    ← Navegación SPA
  app.js                       ← Lógica compartida (sidebar, SSE simulado, etc.)
```

---

## Datos simulados (mock-data.js)

Los datos deben ser realistas para el contexto de Daniel: psicólogo en Cochabamba, Bolivia, talleres de constelaciones familiares.

Incluir al menos:
- 3 talleres (uno completado, uno con inscripciones abiertas, uno borrador)
- 15 leads con variedad de estados, labels, y scores
- 8 conversaciones activas con mensajes reales de WhatsApp (mezcla de texto, respuestas del bot, respuestas manuales de Daniel)
- 12 inscripciones distribuidas entre los talleres
- 10 transacciones (ingresos y gastos)
- Tags automáticos variados (intent, sentiment, quality)

Nombres bolivianos. Montos en bolivianos (Bs.). Fechas en 2026.

---

## Diseño y UX — reglas absolutas

### Sistema de diseño FlowKit — implementación estricta

**Stack visual:** HTML5 + CSS custom properties + clases utilitarias escritas a mano que replican exactamente el sistema Tailwind especificado. No se usa Tailwind CDN — se implementan las clases necesarias manualmente en `design-system.css`.

#### 1. Tipografía (Google Fonts — obligatorio)

Cargar desde Google Fonts en el `<head>` de cada HTML:
- **Inter** — UI general, títulos, descripciones, botones
- **JetBrains Mono** — variables lógicas (`{{nombre}}`), tiempos (`2s`), identificadores de sistema, bloques de código

Prohibido usar fuentes del sistema operativo en ningún elemento.

```css
--font-ui: 'Inter', sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

#### 2. Paleta estructural y materiales

**Fondo raíz (body):**
```css
/* Light */ background-color: #fafafa; /* zinc-50 */
/* Dark */  background-color: #09090b; /* zinc-950 */
```

**Textura de malla espacial (obligatoria en todo fondo principal):**
```css
background-image:
  linear-gradient(to right, rgba(128,128,128,0.10) 1px, transparent 1px),
  linear-gradient(to bottom, rgba(128,128,128,0.10) 1px, transparent 1px);
background-size: 24px 24px;
/* Dark: reducir opacidad a 0.04 */
```

**Material de contenedores (glassmorphism):**
```css
/* Light */ background: rgba(255,255,255,0.95);
/* Dark */  background: rgba(24,24,27,0.95); /* zinc-900 */
backdrop-filter: blur(16px); /* blur-xl */
-webkit-backdrop-filter: blur(16px);
```

#### 3. Jerarquía tipográfica

**Micro-etiquetas (taxonomía, rótulos de fase, categorías):**
```css
font-size: 10px;
text-transform: uppercase;
letter-spacing: 0.15em;
font-weight: 700;
color: #71717a; /* zinc-500 */
```

**Títulos de módulo/panel:**
```css
font-size: 1rem; /* text-base */ o 1.125rem; /* text-lg */
font-weight: 600;
color: #18181b; /* zinc-900 — light */
color: #f4f4f5; /* zinc-100 — dark */
```

**Cuerpo:**
```css
font-size: 0.875rem; /* text-sm */
line-height: 1.625; /* leading-relaxed */
color: #3f3f46; /* zinc-700 — light */
color: #d4d4d8; /* zinc-300 — dark */
```

#### 4. Acentos, estados y badges

Colores permitidos únicamente: `emerald`, `amber`, `rose`, `cyan`, `purple`, `blue`.

**Regla de aplicación en badges/cajas:**
```css
/* Ejemplo con emerald */
color: #059669;              /* emerald-600 — light */
color: #34d399;              /* emerald-400 — dark */
background: #ecfdf5;         /* emerald-50 — light */
background: rgba(16,185,129,0.10); /* dark */
border: 1px solid #a7f3d0;  /* emerald-200 — light */
border: 1px solid rgba(16,185,129,0.20); /* dark */
```

Aplicar este patrón para cada color de acento. Los colores de tags por categoría:
- intent → blue
- sentiment → amber
- objection → rose
- stage → emerald
- behavior → purple
- quality → cyan (naranja en spec original → se mapea a amber para consistencia con la paleta)

**Íconos (Lucide via CDN):** tamaño estándar 20px o 16px. Color heredado del acento o `#71717a` (zinc-500). Nunca negro/blanco puro.

#### 5. Bordes, radios y elevación

**Bordes universales:**
```css
border: 1px solid #e4e4e7; /* zinc-200 — light */
border: 1px solid #27272a; /* zinc-800 — dark */
```

**Radios de esquina:**
```css
--radius-card:   1rem;    /* rounded-2xl — contenedores principales y tarjetas */
--radius-menu:   0.75rem; /* rounded-xl  — menús, botones, selectores */
--radius-input:  0.5rem;  /* rounded-lg  — inputs y badges */
```

**Sombras:**
```css
/* Reposo */
box-shadow: 0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10);
/* Dark reposo */
box-shadow: 0 20px 25px -5px rgba(0,0,0,0.25), 0 8px 10px -6px rgba(0,0,0,0.25);

/* Hover / modales flotantes / focus */
box-shadow: 0 20px 40px rgba(0,0,0,0.10);
/* Dark hover */
box-shadow: 0 20px 40px rgba(0,0,0,0.50);
```

#### 6. Movimiento y animación

**Prohibido:** `ease-in-out`, transiciones lineales en componentes estructurales.

**Curva obligatoria para interacciones estructurales:**
```css
transition-timing-function: cubic-bezier(0.23, 1, 0.32, 1);
transition-duration: 300ms; /* interacciones */
transition-duration: 500ms; /* despliegues mayores */
```

**Hover en contenedores interactivos:**
```css
transform: scale(1.02);
transition: transform 300ms cubic-bezier(0.23, 1, 0.32, 1),
            box-shadow 300ms cubic-bezier(0.23, 1, 0.32, 1);
```

**Hover en botones:**
```css
transition: background-color 200ms, color 200ms, border-color 200ms;
```

**Controles destructivos/edición (group-hover):**
```css
/* Por defecto: invisibles */
opacity: 0;
transition: opacity 200ms;

/* Al hover sobre el contenedor padre */
.card:hover .card-actions { opacity: 1; }
```

**Expansión de acordeón (CSS Grid — obligatorio, sin height: auto hacks):**
```css
/* Contenedor del acordeón */
display: grid;
transition: grid-template-rows 500ms cubic-bezier(0.23, 1, 0.32, 1);

/* Colapsado */
grid-template-rows: 0fr;

/* Expandido */
grid-template-rows: 1fr;

/* Contenido interior */
overflow: hidden;
```

---

Reglas que ya están decididas y son inamovibles:

1. **Sin paneles laterales en ningún módulo** — todo es cards expandibles. El sidebar de navegación es la única excepción.
2. **Cards con header visible siempre** — la info crítica se ve sin expandir. El detalle está en secciones desplegables dentro del card (chevron animado).
3. **Campos del header configurables** — diseñar los cards con slots fijos (checkbox + nombre + estado) y slots opcionales (hasta 4-5 campos configurables).
4. **Desktop first, pero responsivo** — el módulo de Conversaciones debe funcionar perfectamente en móvil (es una sub-app que Daniel usa desde el celular mientras se mueve).
5. **Dark mode** — implementar con CSS custom properties. El toggle debe persistir en localStorage.
6. **Sin emojis en la UI** — excepto donde sea funcionalmente necesario (selector de país, etc.).
7. **Textos en español** — nunca unicode escapes. Siempre caracteres directos: ó, é, í, á, ú, ñ, ¿, ¡.
8. **Tags por categoría con colores propios** — intent=azul, sentiment=amarillo, objection=rojo, stage=verde, behavior=morado, quality=naranja.

---

## Módulos a implementar — especificaciones por módulo

### Sidebar de navegación
- Colapsable (modo icono / modo completo)
- Ítems y jerarquía:
  - Dashboard
  - Conversaciones (badge de mensajes no leídos) — PRIORIDAD 1
  - CRM
  - Workshops (ítem con submenú expandible):
    - Crear taller
    - Inscripciones
    - Asistencia
  - Finanzas
  - Insights
  - Embudo — PRIORIDAD 2
  - Configuraciones
- El submenú de Workshops se expande al hacer clic en el ítem padre, con animación de acordeón (CSS Grid). Los sub-ítems tienen indentación visual y un indicador de ítem activo.
- Avatar + nombre del admin en la parte inferior
- Toggle dark/light mode

### Dashboard (index.html)
- 8 KPIs en cards pequeños: leads este mes, leads nuevos, convertidos, tasa de conversión, talleres activos, ingresos del mes, gastos del mes, ganancia neta
- Sección "Actividad reciente" — últimos 5 eventos (lead nuevo, pago confirmado, inscripción, etc.)
- Sección "Talleres activos" — cards resumidos de talleres en curso
- Indicador SSE simulado: punto verde pulsante "En vivo" en la esquina superior derecha

### Conversaciones (conversations.html)
Este módulo es el más crítico. Leer sección 2.4 de AUDIT-PARA-V2.md completa.

- Layout desktop: lista (300px, colapsable) + chat (flex:1)
- La lista muestra: avatar, nombre, último mensaje, tiempo, badge de estado (open/pending/resolved), canal (WA/Telegram)
- El chat muestra burbujas estilo WhatsApp Web: inbound (izquierda, gris), outbound del bot (derecha, color primario), outbound de Daniel (derecha, color secundario), notas internas (centro, fondo amarillo claro)
- Header del chat: avatar, nombre, estado, tags del lead, botón de ajustes (⚙️)
- El ⚙️ abre un drawer deslizable (overlay, no ocupa espacio): asignación, toggle bot ON/OFF, notas internas, "Resumir bot en nodo..."
- Compositor: campo de texto + botón enviar + botón adjuntar + comandos rápidos (/ para abrir menú de comandos)
- Comandos rápidos simulados: /qr-300, /qr-250, /qr-150, /escalar, /cerrar
- Sub-app móvil: en viewport < 768px, mostrar solo lista. Al tocar una conversación, mostrar solo el chat con back button arriba.
- Simular llegada de mensaje nuevo cada 30 segundos (setTimeout) para demostrar el SSE en vivo

### CRM — Leads (crm.html)
- Tabs principales: **Leads** | **Nurture**
- Chips de filtro (en tab Leads): Todos / Calientes (score≥70) / Sin respuesta 48h / Convertidos / Archivados
- Cada lead es una card expandible
- Header del card: checkbox, avatar con inicial, nombre, label badge, score (barra de progreso o número), último contacto, canal, acciones (editar, archivar, eliminar)
- Secciones desplegables dentro del card:
  1. Perfil — teléfono, email, ciudad, nombre WA, quality del nombre
  2. Historial de conversaciones — lista resumida linkeable
  3. Tags — chips de tags categorizados con colores
  4. Inscripciones — talleres en los que participó con LTV total
  5. Notas internas
- Dropdown inline de label (cold/nurture/cliente/lista_negra) sin abrir el card

**Tab Nurture:**
- Lista de leads en estado nurture o con tag `avisar_prox`
- Por cada lead: nombre, días desde último contacto, score, siguiente acción programada
- Sección "Secuencias activas" — configura los mensajes de nurture: día 3, día 7, día 14. Cada uno con template de texto editable (variables: `{{nombre}}`, `{{taller}}`), URL de contenido opcional, toggle activo/inactivo.
- Sección "Cola de envíos" — mensajes programados pendientes con fecha/hora de envío simulada
- Botón "Enviar ahora" por lead individual para nurture manual inmediato (simulado)

### Workshops — lista y creación (workshops.html)
Leer Épica 1 de GOLDEN-JOURNEYS.md completa.

- Chips de filtro: Todos / Activos / Borrador / Completados / Cancelados
- Card expandible con header: nombre, fecha, badge estado, cupos (X/Y), precio constelar/participar, venue, acciones
- Dropdown inline de estado (cambio rápido sin abrir el card)
- Secciones desplegables dentro del card:
  1. Inscripciones — tabla resumida con nombre, modalidad, pago (badge), asistencia, link a detalle
  2. Finanzas — ingresos automáticos + gastos manuales + ganancia neta
  3. Copy — texto generado editable + botón copiar + hashtags sugeridos
  4. Stats — fill rate, % pagados, ingresos por modalidad
  5. Avisos — solo visible si estado = `inscripciones_abiertas`: cuántos leads tienen tag `avisar_prox`, botón "Enviar aviso masivo"
- Botón "Nuevo taller" — abre form con dos columnas: campos a la izquierda, preview del copy en tiempo real a la derecha. Preview se actualiza mientras Daniel escribe (simulado con JS).

### Workshops > Inscripciones (workshops-enrollments.html)
- Vista global de todas las inscripciones
- Filtros: taller, estado de pago (unpaid/partial/paid/refunded), modalidad (constela/participa), asistencia
- Card por inscripción: nombre lead, taller, modalidad badge, estado de pago badge, monto, fecha inscripción
- Acciones por card: confirmar pago, rechazar, ver comprobante (imagen placeholder con datos OCR simulados: monto, fecha, banco), marcar asistencia

### Workshops > Asistencia (workshops-attendance.html)
Esta pantalla es usada por la compañera de Daniel desde su celular el día del taller. Diseño mobile-first.

**Vista de selección de taller:**
- Lista de talleres ordenada: próximos primero (activos, con color), pasados debajo (opacity reducida)
- Cada fila: nombre del taller, fecha, venue, cupos (X/Y inscritos), badge Activo/Finalizado
- Al tocar una fila → va a la vista de lista de asistentes de ese taller

**Vista de asistentes (pantalla principal de uso):**
- Header: botón "Volver", nombre del taller, fecha, venue, indicador SSE simulado ("Sincronizado" / "Sin conexión en vivo")
- Resumen sticky: "X presentes / Y inscritos" y "X pagados / Y pendientes" — siempre visible
- Buscador por nombre o teléfono (filtra la lista en tiempo real)
- Tabla (o lista de cards en móvil) con columnas: Asistencia, Nombre, Teléfono, Modalidad, Estado de pago, Monto, Acciones
- Control de asistencia: tres opciones como radio buttons visuales con punto de color (verde=Presente, rojo=Ausente, gris=Pendiente). Al seleccionar, el cambio se aplica visualmente de inmediato (optimistic UI).
- Estado de pago como badge: Pagado (emerald), Pago en sitio (amber), Pendiente (rose)
- Acción "Confirmar pago" aparece solo en filas con estado "Pago en sitio" → abre modal de confirmación con nombre del inscrito y monto
- Columnas ordenables (click en header): Nombre, Modalidad, Estado de pago, Monto
- FAB (+) en esquina inferior derecha → modal "Añadir participante de emergencia":
  - Campos: nombre completo (requerido), teléfono (opcional), modalidad (selector: Participa/Constela), estado de pago (selector: Pendiente/Pago en sitio/Pagado), monto (número, auto-rellena según modalidad: 150 participa / 250 constela)
  - Al guardar: aparece en la lista inmediatamente

### Finanzas (finance.html)
- Resumen del mes: ingresos totales, gastos totales, ganancia neta, % de meta alcanzada (barra de progreso)
- Lista de transacciones como cards o tabla
- Filtros: tipo (ingreso/gasto), categoría, taller, mes
- Botón "Nueva transacción" — form inline o modal
- Gráfico de ingresos vs gastos por mes (Chart.js, últimos 6 meses)

### Insights (insights.html)
- Funnel visual: barras de dropout por etapa (new → qualifying → converted)
- Trend semanal: línea de nuevos leads + conversiones (8 semanas, Chart.js)
- Conversión por fuente: donut chart (Facebook, Instagram, referido, directo)
- Salud financiera por taller: stacked bars (pagado/parcial/pendiente)
- Top leads por LTV
- Flow dropoff: % abandono por nodo del embudo

### Embudo — Editor de burbujas (chatbot.html)
- Lista de nodos (burbujas) del embudo como cards verticales conectadas visualmente
- Tipos de nodo con ícono propio: mensaje, IA, captura de datos, detección de keywords, opciones (botones), acción
- Cada nodo expandible: configuración del nodo (texto, delay, siguiente nodo)
- Tab secundario: "Sesiones activas" — leads actualmente en el embudo con su nodo actual
- Toggle de pausa global del embudo (circuit breaker) — prominente, con confirmación

### Configuraciones (settings.html)
Leer sección "Panel de Configuraciones" de AUDIT-PARA-V2.md.

Organizado en secciones colapsables:
1. **Horarios** — hora del cron diario de nurture, delay entre mensajes masivos, ventana de silencio (ej: no enviar entre 22:00 y 08:00)
2. **Bot** — umbral de inactividad para pasar lead a dormant (default 48h), tiempo de text buffer, pausa global del embudo (circuit breaker con confirmación)
3. **Pagos y OCR** — cuentas destino para validación OCR (lista blanca editable), montos default por modalidad, slots QR (4 slots: label, monto, imagen upload simulado, toggle activo/inactivo), modo debug OCR
4. **Notificaciones** — checkboxes de qué eventos generan push a Daniel (nuevo lead, pago confirmado, escalación, etc.)
5. **Equipo** — tabla de usuarios con permisos por módulo (toggles por módulo para cada usuario)
6. **Mi cuenta** — cambiar PIN (formulario de 4 dígitos)

---

## Simulaciones importantes

- **SSE simulado**: usar `setInterval` para simular llegada de mensajes nuevos en Conversaciones (cada 30s) y actualización de KPIs en Dashboard (cada 60s). Mostrar el indicador "En vivo" parpadeando.
- **Notificación push simulada**: cuando llega un "mensaje nuevo" simulado, mostrar un toast en la esquina inferior derecha con el nombre del lead y el inicio del mensaje.
- **OCR simulado**: en la pantalla de inscripciones, al "ver comprobante", mostrar una imagen placeholder con los datos extraídos (monto, fecha, banco) como si hubiera corrido el OCR.
- **Copy generado**: en el form de nuevo taller, mientras se llenan los campos, actualizar el preview del copy en tiempo real con los datos ingresados.

---

## Lo que NO hacer

- No usar React, Vue, ni ningún framework JS
- No usar npm ni node_modules
- No conectar a ninguna API real
- No mandar mensajes de WhatsApp reales
- No hardcodear colores en los componentes — solo variables CSS del design system
- No usar emojis decorativos en la UI
- No crear funcionalidades que no estén especificadas en AUDIT-PARA-V2.md o GOLDEN-JOURNEYS.md
- No usar unicode escapes para caracteres en español

---

## Criterio de éxito

El prototipo está listo cuando Daniel puede:
1. Navegar entre todos los módulos sin recargar la página
2. Expandir y colapsar cards en cada módulo
3. Cambiar estados inline (lead label, taller estado) sin abrir modales
4. Ver una conversación de WhatsApp completa con burbujas bien diferenciadas
5. Enviar un mensaje simulado en el compositor y verlo aparecer en el chat
6. Ver un "mensaje nuevo" llegar en tiempo real (simulado) con su notificación toast
7. Abrir el editor del embudo y ver los nodos conectados
8. Configurar un parámetro de nurture en Settings y ver que "se guarda" (localStorage)
9. Cambiar entre dark y light mode
10. Usar la app en móvil (especialmente Conversaciones) sin que se rompa el layout
