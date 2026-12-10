# Plataforma de Software (Backend & Frontend)

Esta sección resume la plataforma de software que recibe y procesa datos de los
dispositivos, aplica reglas de geocerca y permite consultar la operación desde
la aplicación web.

## Arquitectura de Software Interactiva

Seleccioná un componente para ver qué función cumple dentro de la plataforma.

<div class="manea-platform" data-platform-diagram>
  <section class="manea-platform-overview" data-platform-overview aria-label="Diagrama general de la plataforma">
    <p class="manea-platform-hint">Seleccioná cualquier componente para enfocarlo y conocer su función.</p>
    <div class="manea-platform-lane">
      <h3 class="manea-platform-lane__title">01 · Ingesta de telemetría</h3>
    <div class="manea-platform-flow-row">
      <button class="manea-platform-node" type="button" data-platform-component data-title="Dispositivos" data-description="Los collares generan reportes de ubicación y estado que se transmiten desde el campo." aria-pressed="false" aria-controls="platform-component-description">Dispositivos</button>
      <span class="manea-platform-flow-arrow" aria-hidden="true">→</span>
      <button class="manea-platform-node" type="button" data-platform-component data-title="ChirpStack y EMQX Cloud" data-description="ChirpStack gestiona la red LoRaWAN y los eventos; EMQX Cloud funciona como broker MQTT para transportarlos." aria-pressed="false" aria-controls="platform-component-description">ChirpStack<br>EMQX Cloud · MQTT</button>
      <span class="manea-platform-flow-arrow" aria-hidden="true">→</span>
      <button class="manea-platform-node" type="button" data-platform-component data-title="Worker de eventos" data-description="Proceso independiente que consume eventos MQTT, valida y normaliza la telemetría antes de procesarla." aria-pressed="false" aria-controls="platform-component-description">Worker de eventos</button>
      <span class="manea-platform-flow-arrow" aria-hidden="true">→</span>
      <button class="manea-platform-node" type="button" data-platform-component data-title="PostgreSQL y PostGIS" data-description="Persisten los datos de la plataforma y habilitan consultas geoespaciales para ubicaciones y geocercas." aria-pressed="false" aria-controls="platform-component-description">PostgreSQL<br>PostGIS</button>
    </div>
    </div>

    <div class="manea-platform-bridge" aria-hidden="true">↓ datos almacenados y eventos procesados ↓</div>

    <div class="manea-platform-lane">
      <h3 class="manea-platform-lane__title">02 · Geocercas y tiempo real</h3>
    <div class="manea-platform-flow-row">
      <button class="manea-platform-node" type="button" data-platform-component data-title="Geocercas y eventos" data-description="La lógica de dominio evalúa las ubicaciones respecto de las geocercas asignadas y registra cambios de estado y eventos." aria-pressed="false" aria-controls="platform-component-description">Geocercas<br>y eventos</button>
      <span class="manea-platform-flow-arrow" aria-hidden="true">→</span>
      <button class="manea-platform-node" type="button" data-platform-component data-title="Redis Pub/Sub" data-description="Canal de publicación y suscripción que distribuye actualizaciones de ubicación entre procesos del backend." aria-pressed="false" aria-controls="platform-component-description">Redis<br>Pub/Sub</button>
      <span class="manea-platform-flow-arrow" aria-hidden="true">→</span>
      <button class="manea-platform-node" type="button" data-platform-component data-title="FastAPI" data-description="API para la aplicación y distribución de ubicaciones en tiempo real por WebSocket." aria-pressed="false" aria-controls="platform-component-description">FastAPI<br>REST · WebSocket</button>
      <span class="manea-platform-flow-arrow" aria-hidden="true">→</span>
      <button class="manea-platform-node" type="button" data-platform-component data-title="Aplicación web" data-description="PWA construida con React y TypeScript. Presenta mapa, animales, rodeos, geocercas, alertas y analítica espacial." aria-pressed="false" aria-controls="platform-component-description">Aplicación web<br>React · MapLibre</button>
    </div>
    </div>

    <div class="manea-platform-bridge" aria-hidden="true">↓ flujo de despacho de comandos ↓</div>

    <div class="manea-platform-lane">
      <h3 class="manea-platform-lane__title">03 · Despacho de comandos</h3>
    <div class="manea-platform-flow-row">
      <button class="manea-platform-node" type="button" data-platform-component data-title="Servicios de plataforma" data-description="Los servicios de aplicación crean y gestionan comandos de dispositivo según las operaciones disponibles en el backend." aria-pressed="false" aria-controls="platform-component-description">Servicios de<br>plataforma</button>
      <span class="manea-platform-flow-arrow" aria-hidden="true">→</span>
      <button class="manea-platform-node" type="button" data-platform-component data-title="Comandos pendientes" data-description="Los comandos se persisten con su estado para permitir seguimiento, reintentos y vencimiento." aria-pressed="false" aria-controls="platform-component-description">Comandos<br>pendientes</button>
      <span class="manea-platform-flow-arrow" aria-hidden="true">→</span>
      <button class="manea-platform-node" type="button" data-platform-component data-title="Worker de comandos" data-description="Proceso independiente que toma comandos pendientes, los despacha y actualiza su estado de entrega." aria-pressed="false" aria-controls="platform-component-description">Worker de<br>comandos</button>
      <span class="manea-platform-flow-arrow" aria-hidden="true">→</span>
      <button class="manea-platform-node" type="button" data-platform-component data-title="Downlink por ChirpStack" data-description="El transporte de ChirpStack entrega el comando al dispositivo; las confirmaciones de aplicación vuelven como eventos." aria-pressed="false" aria-controls="platform-component-description">ChirpStack<br>Downlink</button>
    </div>
    </div>
  </section>

  <section class="manea-platform-detail" data-platform-detail aria-live="polite" aria-atomic="true" aria-hidden="true" inert>
    <button class="manea-platform-back" type="button" data-platform-back>← Volver al diagrama</button>
    <div class="manea-platform-detail__content">
      <span class="manea-platform-detail__eyebrow">Componente de la plataforma</span>
      <h3 class="manea-platform-detail__title" data-platform-detail-title></h3>
      <p class="manea-platform-detail__text" data-platform-detail-description></p>
    </div>
  </section>
</div>

## Resumen del Stack Tecnológico

El backend convierte la telemetría del campo en ubicaciones, alertas de
geocerca e históricos para el mapa. La ingesta y el despacho de comandos
funcionan por separado de la API que usa la aplicación web.

| Capa | Tecnología utilizada | Rol principal |
| :--- | :--- | :--- |
| **Red e integración** | ChirpStack y EMQX Cloud (MQTT) | Eventos de dispositivos y transporte de comandos |
| **Backend / API** | Python, FastAPI, SQLAlchemy async | API, servicios de dominio y WebSocket |
| **Persistencia** | PostgreSQL + PostGIS | Datos relacionales y consultas geoespaciales |
| **Tiempo real** | Redis Pub/Sub y WebSocket | Distribución de ubicaciones a la aplicación |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS y MapLibre | Aplicación adaptable de mapas y gestión |

## Conocé la aplicación web

- [Frontend y Visualización](frontend.md)
