# Resultados y Métricas del Sistema

!!! warning "Datos editables de demostración"
    Los gráficos interactivos que ves abajo se alimentan directamente del archivo `docs/datos/resultados.json`.
    Actualmente muestran **valores de referencia iniciales** para ilustrar el formato visual; solo tenés que reemplazar esos números por tus mediciones reales de banco y campo para actualizar toda la página.

## Indicadores Clave de Desempeño

| Parámetro | Valor / Objetivo | Observación |
| :--- | :--- | :--- |
| **Tamaño de paquete de telemetría** | `15 bytes` | Coordenadas, altitud, HDOP, batería y estado de fix |
| **Tamaño de comando downlink** | `7 bytes` | Cambio dinámico de frecuencia de reporte |
| **Confirmación de comando (ACK)** | `5 bytes` | Trazabilidad completa de comandos en plataforma |
| **Consumo en reposo profundo** | `< 15 µA` | Modo de bajo consumo con activación por evento |
| **Ventana de Watchdog** | `30 s` | Supervisión continua y recuperación autónoma |

---

## Gráficos Interactivos de Resultados

<div class="manea-chart-grid">
  <div class="manea-chart-card">
    <h3>1. Autonomía Estimada por Intervalo de Reporte</h3>
    <p>Impacto del bypass inercial evitando encendidos GNSS cuando el animal permanece en reposo.</p>
    <div class="manea-chart-wrap">
      <canvas id="chartAutonomia"></canvas>
    </div>
  </div>

  <div class="manea-chart-card">
    <h3>2. Cobertura RF y Tasa de Entrega (PDR)</h3>
    <p>Relación entre distancia al gateway, nivel de señal recibido (RSSI) y paquetes entregados.</p>
    <div class="manea-chart-wrap">
      <canvas id="chartRf"></canvas>
    </div>
  </div>

  <div class="manea-chart-card">
    <h3>3. Distribución de Eventos de Reporte</h3>
    <p>Proporción de fijaciones satelitales óptimas frente a ciclos ahorrados mediante detección inercial.</p>
    <div class="manea-chart-wrap">
      <canvas id="chartDistribucion"></canvas>
    </div>
  </div>

  <div class="manea-chart-card">
    <h3>4. Tiempo de Fijación Satelital (TTFF)</h3>
    <p>Demora promedio hasta obtener posición válida según condición del entorno y salida temprana por HDOP.</p>
    <div class="manea-chart-wrap">
      <canvas id="chartTtff"></canvas>
    </div>
  </div>
</div>

---

## Cómo cargar tus propios resultados

1. Abrí el archivo [`docs/datos/resultados.json`](datos/resultados.json) en cualquier editor de texto.
2. Modificá únicamente las listas de etiquetas y valores numéricos con los datos obtenidos en tus ensayos.
3. Si querés agregar una tabla comparativa adicional o capturas de mapas/rutas, podés sumarlas debajo en esta misma página en formato Markdown estándar.
