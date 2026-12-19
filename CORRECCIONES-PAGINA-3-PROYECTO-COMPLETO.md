# Correcciones Web Manea — Página `Proyecto` Unificada (Arquitectura, Hardware, Firmware, Software y Avances)

> **Guía final para Juan (complementa los 2 `.md` anteriores).**  
> **Cambio principal de arquitectura:** simplificar toda la web a **3 pestañas limpias** en el menú superior, eliminando el menú desplegable `Tecnología` y unificando todo el recorrido técnico + avances reales en una sola página **`Proyecto`**.

---

## 0. Nueva navegación global *(reemplaza el desplegable de los `.md` anteriores)*

- **Header:** Logo **`Manea`** (sin `-Pirka`) + **3 únicas pestañas**:
  1. **`Inicio`** (`/`) — Promesa, objetivos, qué integra Manea, galería real y quiénes somos.
  2. **`Proyecto`** (`/proyecto/`) — Recorrido completo en una sola página: *Intro (Cómo funciona) → Hardware → Firmware → Plataforma y Frontend → Avances reales*.
  3. **`Participar`** (`/participar/`) — Contacto y sumarse al piloto / colaboración.
- **Rutas viejas (`/tecnologia/*`):** eliminarlas del menú y redirigirlas (si se puede) a las secciones correspondientes de `/proyecto/#...` para evitar 404.
- **Navegación interna en `Proyecto`:** agregar arriba (sticky o justo bajo el encabezado) una barra chica de anclas rápidas:  
  `Cómo funciona · Hardware · Firmware · Plataforma y App · Estado actual`
- **Ajuste en `Inicio` (bloque "Explorá el proyecto"):** apuntar las 4 tarjetas al pie de `Inicio` directo a las anclas de `/proyecto/#...` (`Cómo funciona`, `Hardware`, `Firmware`, `Plataforma y App`).

---

## 1. Intro de `Proyecto` *(traer lo esencial de la ex-página `Cómo funciona`)*

Mantener los **2 bloques visuales simples** que ya estaban muy bien hechos (livianos y claros para productores e inversores), con 3 ajustes puntuales:

1. **Bloque `Dos tramos, un mismo reporte`** (`Collar Pirka —LoRaWAN→ Gateway —Internet→ Plataforma`):
   - **Aclarar cómo sale a Internet el Gateway en el campo** (reemplazar la nota actual por):  
     > *El collar no necesita señal celular propia. El gateway se instala en un punto fijo (casco o puesto) y se conecta a Internet por red fija, móvil o enlace satelital (como Starlink).*
2. **Bloque `No todos los reportes necesitan una posición nueva`** (ciclo de 3 pasos con rama Sí/No de movimiento):
   - Dejarlo tal cual (es claro y corto). En la rama `No`, cambiar *"sin una posición nueva"* por *"sin encender el GPS (reutiliza la última posición válida)"*.
3. **Sacar** el bloque viejo `"Seguí explorando"` al pie (ahora se sigue bajando en la misma página).

---

## 2. Sección `Hardware` *(correcciones puntuales sobre la página actual)*

La parte visual e interactiva de Hardware (despiece de 8 piezas + visor de PCB) está **muy buena** — conservar esa parte visual, **sacar los 2 bloques finales de texto pesado** y pasar directo a **Firmware**:

### 2.1. Secciones que SE ELIMINAN por completo de Hardware
- ❌ **SACAR `03 / Decisiones de ingeniería ("Diseñar para el campo")`:** se elimina completa para acortar la página, evitar texto repetido y pasar directo a **Firmware**.
- ❌ **SACAR `04 / Ficha técnica ("Especificaciones")`:** se elimina completa para mantener la página ágil, visual y sin tablas técnicas largas.

### 2.2. Correcciones de texto y versión en lo que QUEDA (Hero + Despiece + Visor PCB)
| Hoy dice | Cambiar a | Dónde aparece |
|---|---|---|
| `Manea–Pirka` / `Manea-Pirka` | **`Manea`** (proyecto) / **`Pirka`** (collar) | Eyebrow, pieza `05`, lead de PCB, Dorso ítem `4` |
| `Node v2.0` / `PCB v2.0` | **`Pirka v1.0`** / **`PCB v1.0`** | Pieza `05`, lead de PCB, Dorso ítem `4`, textos `alt` |
| `Carcasa MVP Rev 3` | **`Carcasa Pirka v1.0`** | Caption `FIG. 01` |

### 2.3. Actualizar imágenes de la PCB en el visor (`Frente / Dorso / Perspectiva`)
Reemplazar los 3 renders anteriores de la placa por las **versiones finales `v1.0`** en `imagenes/` *(ya vienen en PNG transparente y la serigrafía del dorso dice `NODE v1.0`)*:
- Tab `Frente` → **`imagenes/05-pcb-3d-frente.png`**
- Tab `Dorso` → **`imagenes/05-pcb-3d-dorso.png`** *(nuevo, ya dice `MANEA–PIRKA NODE v1.0`)*
- Tab `Perspectiva` → **`imagenes/05-pcb-3d-isometrica.png`**

> *Nota sobre los hotspots de la PCB:* si preferimos no exponer modelos exactos de reguladores/chips en la web pública, dejar solo la función (*Regulador 3,3 V de bajo consumo*, *Interruptor de carga GNSS*) manteniendo el mismo visor interactivo.

### 2.4. Complemento visual breve antes de pasar a Firmware
- **Sumar 2 tarjetas visuales chicas** (debajo del despiece o del visor de PCB) para mostrar el resto del hardware propio que hoy falta:
  - **Contrapeso inferior** (`imagenes/03-cad-collar-pirka.png`) — *mantiene el módulo orientado hacia arriba sobre el cuello del animal.*
  - **Gabinete Gateway rural IP68** (`imagenes/04-cad-gateway-manea.png`) — *carcasa estanca con parasol térmico para montaje en mástil.*
- **Nota breve al pie del bloque Hardware (1 línea, sin contradicciones):**
  > *La electrónica base y el firmware ya fueron validados en banco sobre nuestro prototipo funcional (`26 µA` en reposo). Los renders corresponden al diseño propio **Pirka v1.0**, actualmente en etapa de fabricación para piloto en campo.*

*(A partir de acá, la página pasa **directo** a la sección **Firmware**).*

---

## 3. Sección `Firmware`

- Insertar a continuación el bloque definido en **`CORRECCIONES-PAGINA-2-TECNOLOGIA-FIRMWARE.md`** (diagrama interactivo estilo Plataforma sin fotos + tarjetas y tabla de consumos aproximados por bloque y total diario).
- Eliminar los links viejos de salto que quedaban al final de ese documento (ya estamos dentro de la misma página `Proyecto`).

---

## 4. Sección `Plataforma y Frontend` *(unificar en un solo bloque)*

Juntar las viejas páginas `/tecnologia/plataforma/` y `/tecnologia/plataforma/frontend/` en una sola sección fluida:

1. **Corregir bugs visuales del diagrama de Plataforma:**
   - Arreglar los cortes feos a mitad de palabra: **`ChirpSta / ck` → `ChirpStack`** y **`Aplicació / n web` → `Aplicación web`** *(aplicar `white-space: nowrap` o ensanchar ligeramente esos nodos)*.
   - Unificar etiqueta `Command Dispatcher` / `Command Dispatcher Worker`.
   - Unificar vocabulario **`GPS` / `GNSS`** *(hoy alterna ambos sin criterio)*.
2. **Integrar Frontend justo debajo del diagrama:**
   - Sacar la tarjeta intermedia `"Conocé la aplicación web →"` que saltaba a otra URL.
   - Mantener las **6 tarjetas de funcionalidades** (`Mapa en tiempo real`, `Geocercas`, `Animales y rodeos`, `Alertas de geocerca`, `Mapas de calor`, `Collares y administración`).
   - **Unificar el resumen del stack:** hoy se repite *React / TypeScript / Vite / Tailwind / MapLibre* en Plataforma y otra vez en Frontend → dejar **un único bloque de 5 tarjetas** de stack al pie.
3. **Resolver la contradicción sobre el cambio de intervalo:**
   - Reemplazar el aviso actual de Frontend (*"El intervalo de reporte no se cambia desde la aplicación"*) por:  
     > *El soporte de comandos remotos por downlink ya está implementado en el firmware y el backend; el control desde la interfaz web se habilitará en la próxima iteración.*
4. **Imagen del mapa:** reemplazar la ilustración esquemática por una **captura real de la app** apenas esté disponible.

---

## 5. Cierre de `Proyecto` — Estado real y próximos pasos *(SACAR los porcentajes "vende humo")*

### Qué SACAR
- **Eliminar** el `72%` de avance general y **todas las barras de porcentaje** (`95%`, `90%`, `85%`, `65%`, `25%`), porque son estimaciones arbitrarias y hoy generan contradicciones (decía `95% Prototipo físico armado` y a la vez `90% Gestión energética sin consumo medido`).
- **Sacar** la foto stock repetida `conectividad-rural.jpg` del banner inferior.

### Qué PONER en su lugar *(honesto, concreto y con fecha)*
- **Encabezado:** `Estado actual del proyecto` + badge **`Última actualización: Diciembre 2026`**.
- **Lista / grilla limpia de hitos reales por estado** (solo 3 estados claros con ícono, **sin porcentajes**):

| Estado | Área | Descripción breve y real |
|---|---|---|
| ✅ **Validado en banco** | **Prototipo funcional y firmware** | Nodo armado en carcasa impresa en 3D, enlace LoRaWAN operativo y reposo profundo medido en **`26 µA`** con multímetro de banco. |
| ✅ **Diseño completo** | **Hardware propio Pirka v1.0** | PCB propia de 4 capas diseñada y simulada (KiCad + LTspice); carcasa, contrapeso y gabinete de Gateway modelados en CAD. |
| 🔧 **En curso** | **Fabricación y ensamble v1.0** | Producción de las primeras placas propias y armado de unidades iniciales para pruebas integrales. |
| 🔧 **En curso** | **Plataforma web y mapa** | Integración de mapa en tiempo real, geocercas, alertas y administración de rodeos y collares. |
| 🎯 **Próximo hito** | **Piloto en campo abierto** | Pruebas junto a productores ganaderos para medir alcance real en terreno, autonomía y experiencia diaria. |

- **Banner de cierre (sin foto stock repetida):**
  - Título: *¿Querés sumarte al piloto o aportar al proyecto?*
  - Texto breve: *Buscamos productores ganaderos, perfiles técnicos e inversores interesados en impulsar desarrollo nacional para el campo.*
  - Botón CTA: **`Ir a Participar →`** (`/participar/`).

---

## 6. Bonus rápido para la Pestaña 3: `Participar` (`/participar/`)

Para que la web cierre sin callejones sin salida cuando el visitante llega desde `Inicio` o `Proyecto`:
- **Agregar un canal de contacto real visible** *(mail directo y/o WhatsApp, o envío real con Formspree / Google Form)* — hoy el formulario solo dice *"Envío no disponible por ahora"* y pide copiar un texto sin decir adónde mandarlo.
- **Corregir bugs visuales:**
  - Título H1 parte mal (`Sumate a Manea– / Pirka`) → cambiar a **`Sumate a Manea`**.
  - Las 3 opciones del paso 1 dejan la tercera tarjeta huérfana en una grilla de 2 columnas → usar **3 columnas en una fila** (o 1 columna vertical limpia).
  - Sacar la foto stock repetida `mvp-productor.jpg`.

---

## Resumen de archivos actualizados en `imagenes/`
*(Se suma el dorso `v1.0` a los 8 archivos de la entrega anterior)*:
- **`05-pcb-3d-dorso.png`** *(nuevo, PNG transparente — dice `MANEA–PIRKA NODE v1.0` en la serigrafía)*
