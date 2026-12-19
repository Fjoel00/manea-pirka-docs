# Correcciones Web Manea — Tecnología: Firmware

> **Guía final y directa para Juan.**  
> **Criterio visual:** replicar exactamente la misma estética y componente interactivo que ya existe en **`/tecnologia/plataforma/`** (**sin fotos ni imágenes raster** — solo recuadros, subbloques, íconos, flechas SVG, badges y tarjetas con la misma paleta).

---

## 0. Cambio de estructura en `Tecnología`

- **Sacar** como pestañas separadas:
  - `Cómo funciona` (`/tecnologia/arquitectura/`)
  - `Resultados y métricas` (`/tecnologia/resultados/`)
- **Organizar `Tecnología`** en una sola landing / vista con **3 apartados claros**:
  1. **Hardware**
  2. **Firmware** *(este documento)*
  3. **Backend / Frontend** *(Plataforma + App web)*

---

## 1. Encabezado del apartado (`page-intro`)

- **Eyebrow:** `TECNOLOGÍA · FIRMWARE EMBEBIDO`
- **Título (H1 / H2):** `Firmware del collar Pirka`
- **Bajada breve (1 línea):** *Arquitectura por eventos pensada para dormir en reposo profundo más del 99% del tiempo y activar cada bloque solo cuando aporta información.*

---

## 2. Diagrama Interactivo de Bloques *(mismo componente que Plataforma)*

- **Sin imágenes:** usar únicamente recuadros, subbloques internos, íconos vectoriales (o emojis minimalistas) y flechas SVG interconectadas.
- **Sin nombres de hardware:** en este diagrama **no nombrar marcas ni modelos de chips/sensores** (solo función, bus y características clave).
- **Contenedor punteado principal:** `FIRMWARE DEL COLLAR · ARQUITECTURA POR EVENTOS`

### 2.1. Bloques y subbloques internos (3 columnas dentro del contenedor)

#### Columna 1 — Entradas
| Bloque | Ícono sugerido | Badge | Subtexto breve |
|---|---|---|---|
| **Acelerómetro** | Actividad / pulso | `I2C2` | Detección de pastoreo y fuga |
| **GNSS** | Satélite / pin | `UART1` | Posición a demanda · corte HDOP |
| **Monitoreo de batería** | Batería | `ADC` | Tensión real · guardia baja carga |

#### Columna 2 — Control, Datos y Memoria *(con subbloques internos)*
- **Planificador + STOP2** *(ícono CPU / reloj)*
  - Subbloques internos (chips/recuadros chicos):
    - `Por eventos`
    - `Reposo STOP2`
    - `Bypass inercial`
    - `Reloj RTC`
    - `Watchdog 30 s`
- **Telemetría y Comandos** *(ícono paquete / trama)*
  - Subbloques internos detallando cada `fPort`:
    - `Uplink posición` → **`fPort 10 · 16 B`**
    - `Downlink intervalo` → **`fPort 10 · 7 B`**
    - `Confirmación ACK` → **`fPort 20 · 5 B`**
- **Memoria Flash NVM** *(ícono memoria / chip · badge `CRC32`)*
  - Subtexto breve: *Intervalo guardado y sesión LoRaWAN persistente*

#### Columna 3 — Salida RF *(solo Stack LoRaWAN con subbloques internos)*
- **Stack LoRaWAN** *(ícono antena / señal)*
  - Subbloques internos:
    - `Banda AU915`
    - `OTAA / Sesión fija`
    - `Ventanas RX1 / RX2`
    - `Sub-GHz · +22 dBm`
- **Flecha de salida externa (borde derecho):** `→ Gateway / Plataforma`

### 2.2. Conexiones entre bloques (flechas SVG)
1. `Acelerómetro` → `Planificador + STOP2` *(evento de movimiento o fuga)*
2. `GNSS` ↔ `Planificador + STOP2` *(encendido bajo demanda o bypass)*
3. `GNSS` → `Telemetría y Comandos` *(posición y precisión HDOP)*
4. `Monitoreo de batería` → `Planificador + STOP2` *(habilitación segura de carga)*
5. `Monitoreo de batería` → `Telemetría y Comandos` *(tensión de batería en mV)*
6. `Planificador + STOP2` ↔ `Telemetría y Comandos` *(disparo de reporte / nuevo intervalo)*
7. `Telemetría y Comandos` ↔ `Memoria Flash NVM` *(guardar intervalo con CRC32)*
8. `Telemetría y Comandos` ↔ `Stack LoRaWAN` *(uplinks fPort 10, downlinks fPort 10 y ACK fPort 20)*
9. `Memoria Flash NVM` ↔ `Stack LoRaWAN` *(restauración de sesión tras reinicio)*
10. `Stack LoRaWAN` → `Gateway / Plataforma` *(enlace RF rural)*

### 2.3. Panel lateral / superior *(igual que Plataforma)*

#### Modos de exploración (filtros que iluminan nodos y flechas)
1. **Vista general:** *Todos los bloques interconectados del firmware sobre una base de reposo profundo `STOP2`.*
2. **Ahorro por bypass inercial:** *Si el animal no se desplazó, el GNSS queda apagado (`0` consumo satelital) y se envía un reporte liviano en `fPort 10`.*
3. **Adquisición GNSS a demanda:** *Ante movimiento y con batería segura, se enciende el GNSS y se corta apenas logra precisión `HDOP`.*
4. **Control remoto y persistencia:** *Comandos en `fPort 10` se validan, guardan en Flash con `CRC32` y devuelven confirmación `ACK` en `fPort 20`.*

#### Simulaciones paso a paso *(Play / Pausa / Reiniciar)*
- **Simulación 1 — Ciclo con ahorro (Bypass sin GPS):**
  1. Collar en reposo `STOP2` (`26 µA` medidos en banco).
  2. Reloj `RTC` despierta al `Planificador`.
  3. `Acelerómetro (I2C2)` confirma que no hubo desplazamiento y `Batería (ADC)` valida tensión.
  4. `Planificador` aplica **Bypass inercial** (`GNSS` permanece apagado).
  5. `Telemetría` empaqueta `16 B` en `fPort 10` con última posición válida y estado bypass.
  6. `Stack LoRaWAN` transmite al Gateway, abre ventanas `RX1/RX2` y el collar vuelve a `STOP2`.
- **Simulación 2 — Cambio remoto de intervalo (Downlink + ACK):**
  1. Tras un uplink, `Stack LoRaWAN` abre sus ventanas `RX1/RX2`.
  2. Recibe downlink de `7 B` en `fPort 10` con el nuevo intervalo.
  3. `Telemetría y Comandos` valida rango y evita duplicados por secuencia.
  4. `Memoria Flash NVM` guarda el nuevo período protegido con `CRC32`.
  5. `Planificador` reprograma el reloj `RTC` y encola confirmación `ACK` de `5 B` en `fPort 20`.

---

## 3. Consumos por Bloque y Total Estimado *(tarjetas + tabla limpia, sin fotos)*

Ubicar justo debajo del diagrama interactivo, manteniendo la misma estética de tarjetas oscuras/claras, íconos y badges numéricos (sin gráficos falsos ni fotos).

- **Título:** `Perfil de consumo del firmware`
- **Bajada breve:** *Valores conseguidos en pruebas de banco sobre el prototipo funcional y estimación diaria con una celda 18650 (`2600 mAh`).*

### 3.1. Tarjetas resumen superiores (3 KPI cards con ícono)
1. 🔋 **`26 µA`** — **Reposo profundo `STOP2`** *(conseguido en banco · objetivo `< 15 µA` en Pirka v1.0)*
2. 📡 **`~0,05 mAh`** — **Por paquete LoRaWAN** *(trama compacta de `16 B` a `+22 dBm`)*
3. ⚡ **`~5,5 – 9,5 mAh/día`** — **Consumo diario estimado** *(según cantidad de fixes GNSS y bypass inercial)*

### 3.2. Desglose aproximado por bloque

| Bloque / Etapa | Consumo aproximado | Gasto equivalente | Comportamiento |
|---|---|---|---|
| **Reposo profundo (`STOP2`)** | **`26 µA`** | `~0,62 mAh / día` | Nodo armado en reposo (> 99% del tiempo) |
| **Microcontrolador activo (`SLEEP`)** | **`~2,2 mA`** | `< 0,1 mAh / día` | Ejecución breve de eventos y lectura de sensores |
| **Ventana GNSS activa** | **`~38 – 45 mA`** | `~0,17 – 0,50 mAh / fix` | Según duración (`15 s` hot/HDOP a `45 s` máx.); se evita con bypass inercial |
| **Transmisión LoRaWAN (`+22 dBm`)** | **Pico `~120 mA`** *(~1,5 s)* | `~0,05 mAh / paquete` | `~4,8 mAh / día` reportando cada 15 min (96 envíos/día) |

### 3.3. Total diario estimado *(referencia celda 18650 · 2600 mAh)*

| Escenario | Total diario | Referencia |
|---|---|---|
| **Base + Radio cada 15 min (con bypass inercial)** | **`~5,5 mAh / día`** | Reposo (`0,62 mAh`) + 96 envíos LoRaWAN (`4,8 mAh`) sin encender GPS |
| **Uso mixto con movimiento (8 a 16 fixes GNSS/día)** | **`~7,0 – 9,5 mAh / día`** | Referencia de varios meses de autonomía *(a validar en piloto de campo con Pirka v1.0)* |

> **Nota breve al pie:** *Reposo, MCU y transmisión RF medidos en laboratorio sobre prototipo armado; ventana GNSS estimada en operación nominal (receptor + antena activa + MCU). La autonomía final se validará en campo con Pirka v1.0.*

---

## 4. Cierre / Navegación dentro de Tecnología

- Mantener tarjetas limpias de salto (estilo Plataforma) hacia:
  - **Hardware (Pirka v1.0)** → despiece, carcasa y PCB propia
  - **Backend / Frontend** → infraestructura de datos y mapa web
