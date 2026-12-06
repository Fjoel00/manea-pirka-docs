# Arquitectura del Sistema

!!! info "Enfoque de documentación pública"
    Este documento presenta la **arquitectura funcional extremo a extremo** de Manea-Pirka organizada por capas, flujos de datos y ahorro energético, manteniendo abstraídos los detalles confidenciales de implementación de hardware.

## 1. Esquema General por Capas

<div class="manea-arch-board">
  <div class="manea-arch-board__header">
    <span class="manea-arch-board__title">Flujo Integral Manea-Pirka — Del Campo a la Pantalla</span>
    <div class="manea-arch-board__legend">
      <span class="manea-legend-dot manea-legend-dot--amber">Telemetría y Eventos</span>
      <span class="manea-legend-dot manea-legend-dot--teal">Control y Ahorro Energético</span>
    </div>
  </div>

  <div class="manea-arch-layers">
    <!-- CAPA 1 -->
    <div class="manea-arch-layer manea-arch-layer--highlight">
      <div class="manea-arch-layer__head">
        <span class="manea-arch-step">01</span>
        <span class="manea-arch-layer__title">Collar Inteligente en Campo</span>
      </div>

      <div class="manea-arch-node manea-arch-node--teal">
        <svg class="manea-arch-node__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
        <div>
          <strong>Detección Inercial</strong>
          <span>Identifica actividad, pastoreo o reposo para activar el bypass de GPS.</span>
        </div>
      </div>

      <div class="manea-arch-node manea-arch-node--amber">
        <svg class="manea-arch-node__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        <div>
          <strong>Geoposicionamiento Satelital</strong>
          <span>Encendido bajo demanda con corte temprano por precisión HDOP.</span>
        </div>
      </div>

      <div class="manea-arch-node manea-arch-node--teal">
        <svg class="manea-arch-node__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        <div>
          <strong>Gestión Energética (&lt; 15 µA)</strong>
          <span>Reposo profundo, monitoreo de batería y recuperación autónoma.</span>
        </div>
      </div>

      <div class="manea-arch-node manea-arch-node--amber">
        <svg class="manea-arch-node__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
        <div>
          <strong>Enlace RF LPWAN</strong>
          <span>Transmisión compacta de largo alcance y recepción de comandos.</span>
        </div>
      </div>
    </div>

    <!-- CONECTOR 1 -> 2 -->
    <div class="manea-arch-link">
      <span class="manea-arch-link__badge">Uplink 15 B</span>
      <svg class="manea-arch-arrow manea-arch-arrow--right" viewBox="0 0 54 22" fill="none">
        <line x1="2" y1="7" x2="46" y2="7" stroke="#ffa02e" stroke-width="2.5" class="manea-flow-line"/>
        <polygon points="44,2 53,7 44,12" fill="#ffa02e"/>
        <line x1="52" y1="16" x2="8" y2="16" stroke="#2dd4bf" stroke-width="2" class="manea-flow-line"/>
        <polygon points="10,12 1,16 10,20" fill="#2dd4bf"/>
      </svg>
      <svg class="manea-arch-arrow manea-arch-arrow--down" viewBox="0 0 24 36" fill="none">
        <line x1="12" y1="2" x2="12" y2="28" stroke="#ffa02e" stroke-width="2.5" class="manea-flow-line"/>
        <polygon points="6,26 12,35 18,26" fill="#ffa02e"/>
      </svg>
      <span class="manea-arch-link__badge manea-arch-link__badge--teal">Downlink 7 B</span>
    </div>

    <!-- CAPA 2 -->
    <div class="manea-arch-layer">
      <div class="manea-arch-layer__head">
        <span class="manea-arch-step">02</span>
        <span class="manea-arch-layer__title">Conectividad Rural</span>
      </div>

      <div class="manea-arch-node manea-arch-node--amber">
        <svg class="manea-arch-node__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.2 19.1 19.1"/></svg>
        <div>
          <strong>Estación Base / Gateway</strong>
          <span>Cobertura sub-GHz en kilómetros de campo abierto sin señal celular.</span>
        </div>
      </div>

      <div class="manea-arch-node manea-arch-node--teal">
        <svg class="manea-arch-node__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
        <div>
          <strong>Servidor de Red LoRaWAN</strong>
          <span>Seguridad de sesión, deduplicación de tramas y cola de downlinks.</span>
        </div>
      </div>

      <div class="manea-arch-node manea-arch-node--amber">
        <svg class="manea-arch-node__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        <div>
          <strong>Sesión Persistente</strong>
          <span>Recuperación continua sin renegociaciones innecesarias en campo.</span>
        </div>
      </div>
    </div>

    <!-- CONECTOR 2 -> 3 -->
    <div class="manea-arch-link">
      <span class="manea-arch-link__badge">Eventos JSON</span>
      <svg class="manea-arch-arrow manea-arch-arrow--right" viewBox="0 0 54 22" fill="none">
        <line x1="2" y1="7" x2="46" y2="7" stroke="#ffa02e" stroke-width="2.5" class="manea-flow-line"/>
        <polygon points="44,2 53,7 44,12" fill="#ffa02e"/>
        <line x1="52" y1="16" x2="8" y2="16" stroke="#2dd4bf" stroke-width="2" class="manea-flow-line"/>
        <polygon points="10,12 1,16 10,20" fill="#2dd4bf"/>
      </svg>
      <svg class="manea-arch-arrow manea-arch-arrow--down" viewBox="0 0 24 36" fill="none">
        <line x1="12" y1="2" x2="12" y2="28" stroke="#ffa02e" stroke-width="2.5" class="manea-flow-line"/>
        <polygon points="6,26 12,35 18,26" fill="#ffa02e"/>
      </svg>
      <span class="manea-arch-link__badge manea-arch-link__badge--teal">Comandos / ACK</span>
    </div>

    <!-- CAPA 3 -->
    <div class="manea-arch-layer">
      <div class="manea-arch-layer__head">
        <span class="manea-arch-step">03</span>
        <span class="manea-arch-layer__title">Plataforma y Visualización</span>
      </div>

      <div class="manea-arch-node manea-arch-node--amber">
        <svg class="manea-arch-node__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        <div>
          <strong>Ingesta y Decoder Binario</strong>
          <span>Traduce los 15 bytes en coordenadas, altitud, HDOP y batería.</span>
        </div>
      </div>

      <div class="manea-arch-node manea-arch-node--teal">
        <svg class="manea-arch-node__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
        <div>
          <strong>Backend, API y Alertas</strong>
          <span>Histórico temporal, geocercas, detección de fugas y reglas de negocio.</span>
        </div>
      </div>

      <div class="manea-arch-node manea-arch-node--amber">
        <svg class="manea-arch-node__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        <div>
          <strong>Panel Web / Mobile</strong>
          <span>Mapa del rodeo, estado energético y cambio remoto de frecuencia.</span>
        </div>
      </div>
    </div>
  </div>
</div>

---

## 2. Ciclo Inteligente de Operación y Ahorro Energético

Para maximizar la autonomía en campo, el collar decide dinámicamente si necesita energizar el receptor satelital o si puede aprovechar la detección inercial:

<div class="manea-cycle">
  <div class="manea-cycle-step manea-cycle-step--sleep">
    <span class="manea-cycle-num">1</span>
    <div>
      <strong>Estado base: Reposo Profundo (&lt; 15 µA)</strong><br>
      <span style="font-size:0.84rem;opacity:0.86;">El dispositivo permanece dormido la mayor parte del día con consumo mínimo y supervisión continua ante fallos.</span>
    </div>
  </div>

  <div class="manea-cycle-connector">▼ Despertar programado o por movimiento — Evaluación inercial ▼</div>

  <div class="manea-cycle-branches">
    <div class="manea-branch manea-branch--eco">
      <span class="manea-branch__tag">Camino de Máximo Ahorro</span>
      <h4>Animal en reposo → Bypass Inercial</h4>
      <ul>
        <li>No se registra desplazamiento significativo desde el último reporte.</li>
        <li><strong>El receptor satelital permanece apagado</strong> (0 gasto GNSS).</li>
        <li>Se arma un reporte liviano indicando estado <code>Bypass Inercial (0x03)</code> y nivel actual de batería.</li>
      </ul>
    </div>

    <div class="manea-branch manea-branch--gnss">
      <span class="manea-branch__tag">Camino de Geoposicionamiento</span>
      <h4>Animal en movimiento → Fix GNSS Optimizado</h4>
      <ul>
        <li>Se energiza el módulo satelital únicamente durante el tiempo imprescindible.</li>
        <li><strong>Salida temprana por HDOP:</strong> apenas la precisión alcanza el objetivo, se corta la alimentación de inmediato.</li>
        <li>Se empaquetan latitud, longitud, altitud, calidad HDOP y batería.</li>
      </ul>
    </div>
  </div>

  <div class="manea-cycle-connector">▼ Empaquetado binario y enlace bidireccional ▼</div>

  <div class="manea-cycle-step manea-cycle-step--tx">
    <span class="manea-cycle-num">3</span>
    <div>
      <strong>Transmisión Compacta (15 bytes) + Ventana de Control Remoto</strong><br>
      <span style="font-size:0.84rem;opacity:0.86;">El collar envía su telemetría a la plataforma. Si el productor cambió el intervalo desde la web (downlink de 7 bytes), el collar lo aplica y devuelve una confirmación ACK (5 bytes) antes de volver a dormir.</span>
    </div>
  </div>
</div>

---

## 3. Estructura Visual del Contrato Binario

Cada transmisión de telemetría ocupa exactamente **15 bytes**, reduciendo al mínimo el tiempo en el aire (*Time on Air*) y el consumo de batería:

<div class="manea-packet-box">
  <div class="manea-packet-title">
    <span>Trama Uplink de Telemetría (fPort 10)</span>
    <span class="manea-pill manea-pill--active">Total: 15 Bytes</span>
  </div>
  <div class="manea-packet-bar">
    <div class="manea-byte-seg manea-byte-seg--dark"><strong>Ver</strong><span>1 B</span></div>
    <div class="manea-byte-seg manea-byte-seg--dark"><strong>Tipo</strong><span>1 B</span></div>
    <div class="manea-byte-seg manea-byte-seg--amber"><strong>Latitud</strong><span>4 B</span></div>
    <div class="manea-byte-seg manea-byte-seg--amber"><strong>Longitud</strong><span>4 B</span></div>
    <div class="manea-byte-seg manea-byte-seg--teal"><strong>Altitud</strong><span>2 B</span></div>
    <div class="manea-byte-seg manea-byte-seg--teal"><strong>HDOP</strong><span>1 B</span></div>
    <div class="manea-byte-seg"><strong>Batería</strong><span>1 B</span></div>
    <div class="manea-byte-seg"><strong>Fix</strong><span>1 B</span></div>
  </div>
</div>

| Canal | Sentido | Tamaño | Función Principal |
| :--- | :--- | :---: | :--- |
| **Telemetría (`fPort 10`)** | Collar → Plataforma | `15 bytes` | Versión, tipo de reporte (periódico / emergencia), coordenadas, altitud, precisión (HDOP), batería (%) y estado de fix (`No Fix`, `GPS`, `DGPS`, `Bypass Inercial`). |
| **Configuración (`fPort 10`)** | Plataforma → Collar | `7 bytes` | Ajuste remoto del intervalo de reporte en segundos con número de secuencia. |
| **Confirmación ACK (`fPort 20`)** | Collar → Plataforma | `5 bytes` | Acuse de recibo del comando aplicado, rechazado o con error para trazabilidad completa en la plataforma. |

---

## Mecanismos de Resiliencia

- **Persistencia no volátil:** la configuración operativa y el contexto de sesión se resguardan de forma permanente para evitar renegociaciones innecesarias tras un reinicio.
- **Supervisión continua (Watchdog):** vigilancia permanente de tareas críticas con recuperación automática ante cualquier anomalía en campo.
- **Eficiencia de enlace:** tramas mínimas con confirmación selectiva pensadas para operar a kilómetros de distancia con baterías compactas.
