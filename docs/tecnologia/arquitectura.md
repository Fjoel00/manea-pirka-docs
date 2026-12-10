# Arquitectura del sistema

<section class="manea-arch-overview" aria-labelledby="arch-overview-title" data-arch-overview>
  <div class="manea-arch-overview__heading">
    <span class="manea-arch-overview__eyebrow">De la señal a la decisión</span>
    <h2 id="arch-overview-title">El recorrido de cada ubicación</h2>
    <p>Cuatro etapas conectan el collar Pirka en el campo con el mapa de la aplicación.</p>
  </div>

  <div class="manea-arch-overview__steps" role="group" aria-label="Etapas del flujo de información">
    <button class="manea-arch-overview__step is-active" type="button" data-arch-stage="collar" aria-pressed="true">
      <span class="manea-arch-overview__number">01</span>
      <strong>Collar inteligente</strong>
      <small>Detecta y transmite</small>
    </button>
    <button class="manea-arch-overview__step" type="button" data-arch-stage="network" aria-pressed="false">
      <span class="manea-arch-overview__number">02</span>
      <strong>Conectividad rural</strong>
      <small>Transporta la señal</small>
    </button>
    <button class="manea-arch-overview__step" type="button" data-arch-stage="backend" aria-pressed="false">
      <span class="manea-arch-overview__number">03</span>
      <strong>Backend y datos</strong>
      <small>Procesa y organiza</small>
    </button>
    <button class="manea-arch-overview__step" type="button" data-arch-stage="app" aria-pressed="false">
      <span class="manea-arch-overview__number">04</span>
      <strong>Aplicación</strong>
      <small>Lo muestra al equipo</small>
    </button>
  </div>

  <div class="manea-arch-overview__directions">
    <div class="manea-arch-overview__lane manea-arch-overview__uplink">
      <span>Telemetría hacia la plataforma</span>
      <svg viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true">
        <line x1="2" y1="8" x2="390" y2="8" />
        <path d="M390 2 L399 8 L390 14 Z" />
      </svg>
    </div>
    <div class="manea-arch-overview__lane manea-arch-overview__downlink">
      <span>Comandos de regreso al collar</span>
      <svg viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true">
        <line x1="398" y1="8" x2="10" y2="8" />
        <path d="M10 2 L1 8 L10 14 Z" />
      </svg>
    </div>
  </div>

  <div class="manea-arch-overview__detail" data-arch-detail aria-live="polite" aria-atomic="true">
    <strong data-arch-detail-title>01 · Collar inteligente</strong>
    <p data-arch-detail-copy>Sensores de movimiento y GNSS obtienen el estado y la ubicación del animal. El dispositivo optimiza el consumo y envía una trama compacta por el enlace de radio.</p>
  </div>
</section>

[Explorá el diagrama interactivo de Plataforma](plataforma/index.md)

## Cómo ahorra energía el collar

El collar usa la detección de movimiento para decidir cuándo necesita obtener una
posición satelital. Así evita encender el receptor GPS en ciclos en los que no
detecta un desplazamiento significativo.

<div class="manea-cycle">
  <div class="manea-cycle-step manea-cycle-step--sleep">
    <span class="manea-cycle-num">1</span>
    <div>
      <strong>Reposo profundo</strong>
      <span class="manea-cycle-copy">Entre ciclos, el collar reduce el consumo al mínimo. El objetivo de diseño en reposo profundo es <strong>menos de 15 µA</strong>; no es un resultado medido publicado.</span>
    </div>
  </div>

  <div class="manea-cycle-connector">2 · Despierta y evalúa si hubo movimiento</div>

  <div class="manea-cycle-branches">
    <div class="manea-branch manea-branch--eco">
      <span class="manea-branch__tag">Si no detecta desplazamiento</span>
      <h3>Reporta sin encender el GPS</h3>
      <p>El collar mantiene apagado el receptor satelital y prepara un reporte de estado y batería.</p>
    </div>
    <div class="manea-branch manea-branch--gnss">
      <span class="manea-branch__tag">Si detecta desplazamiento</span>
      <h3>Obtiene una nueva posición</h3>
      <p>Enciende el receptor satelital y lo apaga al alcanzar el objetivo de precisión. Luego prepara el reporte con la ubicación.</p>
    </div>
  </div>

  <div class="manea-cycle-step manea-cycle-step--tx">
    <span class="manea-cycle-num">3</span>
    <div>
      <strong>Envía el reporte y vuelve a reposo</strong>
      <span class="manea-cycle-copy">La comunicación compacta reduce el tiempo de transmisión. Tras reportar, el collar retoma su ciclo de bajo consumo.</span>
    </div>
  </div>
</div>

## Del collar al gateway

<div class="manea-device-grid">
  <article class="manea-device-card">
    <h3>Diseñado para operar en campo</h3>
    <p>El collar combina detección de movimiento, posicionamiento satelital y monitoreo de batería. Conserva su configuración al reiniciar y cuenta con un mecanismo de recuperación ante fallos.</p>
  </article>
  <article class="manea-device-card">
    <h3>Conectividad rural</h3>
    <p>Los reportes de ubicación viajan en tramas compactas de 15 o 16 bytes por LoRaWAN. El collar se comunica por radio con el gateway sin depender de señal celular propia; el gateway se conecta a la red para entregar los datos a la plataforma.</p>
  </article>
</div>
