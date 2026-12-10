# Resultados y Métricas del Sistema

!!! warning "Los gráficos todavía no muestran resultados de ensayos"
    Los gráficos interactivos se alimentan de `docs/datos/resultados.json`, cuyos valores son ejemplos de formato y están marcados como pendientes de mediciones reales. No deben interpretarse como rendimiento medido ni como resultados producidos por la plataforma.

## Indicadores Clave de Desempeño

| Parámetro | Valor / Objetivo | Observación |
| :--- | :--- | :--- |
| **Tamaño de trama de telemetría** | `15 bytes`* | Especificación de dispositivo documentada en la sección de arquitectura |
| **Tamaño de comando downlink** | `7 bytes`* | Especificación de configuración del dispositivo |
| **Confirmación de comando (ACK)** | `5 bytes`* | Especificación de confirmación del dispositivo |
| **Consumo en reposo profundo** | `< 15 µA`* | Objetivo indicado para el hardware; requiere medición publicada |
| **Watchdog** | `30 s`* | Parámetro informado en documentación de hardware |

Estos parámetros describen el diseño documentado del dispositivo y no son
métricas medidas por el backend. Los resultados de autonomía, cobertura RF,
distribución de reportes y TTFF siguen pendientes de cargar con evidencia de
pruebas reproducibles.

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
