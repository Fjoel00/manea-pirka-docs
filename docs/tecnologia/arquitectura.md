---
title: Del collar al mapa
---

<header class="system-intro">
  <span class="system-kicker">Tecnología / Cómo funciona</span>
  <h1>Del collar al mapa</h1>
  <p>Cómo viaja un reporte desde el campo y cuándo el collar Pirka decide buscar una nueva ubicación.</p>
</header>

<section class="system-flow" aria-labelledby="system-flow-title">
  <span class="system-kicker">01 / Recorrido del dato</span>
  <h2 id="system-flow-title">Dos tramos, un mismo reporte</h2>
  <ol class="system-route" role="list">
    <li>
      <div><span class="system-route__index" aria-hidden="true">01</span><h3>Collar Pirka</h3><p>Transmite el reporte por radio.</p></div>
      <span class="system-route__hop">LoRaWAN <span aria-hidden="true"></span></span>
    </li>
    <li>
      <div><span class="system-route__index" aria-hidden="true">02</span><h3>Gateway</h3><p>Recibe la señal en el campo y la reenvía.</p></div>
      <span class="system-route__hop">Internet <span aria-hidden="true"></span></span>
    </li>
    <li>
      <div><span class="system-route__index" aria-hidden="true">03</span><h3>Plataforma</h3><p>Procesa el reporte; si trae una nueva ubicación, la app la puede mostrar en el mapa.</p></div>
    </li>
  </ol>
  <p class="system-flow__note"><strong>El collar no necesita señal celular propia.</strong> El tramo por Internet empieza en el gateway.</p>
</section>

<section class="system-cycle" aria-labelledby="system-cycle-title">
  <div class="system-cycle__heading">
    <span class="system-kicker">02 / Ciclo del collar</span>
    <h2 id="system-cycle-title">No todos los reportes necesitan una posición nueva</h2>
    <p>Buscar señal satelital en cada ciclo gastaría energía aunque el animal no se hubiera movido. Por eso el collar primero evalúa el movimiento y después decide qué reportar.</p>
  </div>
  <div class="system-cycle__visual">
    <ol class="system-cycle__timeline" role="list">
      <li>
        <span class="system-cycle__index" aria-hidden="true">01</span>
        <div><h3>Despierta del reposo</h3><p>Entre ciclos, el collar permanece en reposo profundo.</p></div>
      </li>
      <li class="system-cycle__decision">
        <span class="system-cycle__index" aria-hidden="true">02</span>
        <div>
          <h3>¿Detectó desplazamiento?</h3>
          <ul class="system-branches" role="list">
            <li><span class="system-kicker">No</span><strong>Mantiene el receptor apagado</strong><p>Prepara un reporte de estado y batería sin una posición nueva.</p></li>
            <li><span class="system-kicker">Sí</span><strong>Activa el receptor satelital</strong><p>Busca una posición nueva para incluirla en el reporte.</p></li>
          </ul>
        </div>
      </li>
      <li>
        <span class="system-cycle__index" aria-hidden="true">03</span>
        <div><h3>Transmite y vuelve a reposo</h3><p>En ambos casos envía el reporte y vuelve al modo de bajo consumo.</p></div>
      </li>
    </ol>
  </div>
</section>
