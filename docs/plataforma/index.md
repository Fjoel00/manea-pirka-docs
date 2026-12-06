# Plataforma de Software (Backend & Frontend)

!!! note "Espacio preparado para la documentación de Plataforma"
    Esta sección está pensada para documentar todo el stack tecnológico encargado de recibir, procesar, almacenar y visualizar la telemetría enviada por los collares **Manea-Pirka**. Podés editar textos, tablas, capturas y el diagrama de abajo libremente.

## Arquitectura de Software (Editable en Markdown)

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#00453D', 'primaryTextColor': '#FAF4DC', 'primaryBorderColor': '#FFA02E', 'lineColor': '#FFA02E', 'secondaryColor': '#0F6B60', 'tertiaryColor': '#002B26', 'fontFamily': 'Plus Jakarta Sans, sans-serif'}}}%%
flowchart LR
    NS["Servidor de Red<br/>(Webhook / MQTT)"]:::dark --> ING["Servicio de Ingesta<br/>y Decoder Binario"]:::green
    ING --> DB[("Base de Datos<br/>Temporal / Relacional")]:::teal
    ING --> AL["Motor de Alertas<br/>y Geocercas"]:::amber
    DB --> API["Backend API<br/>REST / Tiempo Real"]:::green
    AL --> API
    API --> FE["Frontend Web / Mobile<br/>Mapas y Analítica"]:::amber
    FE -.->|"Cambio de intervalo"| API
    API -.->|"Encola Downlink"| NS

    classDef dark fill:#002B26,stroke:#2DD4BF,stroke-width:2px,color:#FAF4DC
    classDef green fill:#00453D,stroke:#FFA02E,stroke-width:2px,color:#FAF4DC
    classDef teal fill:#0F766E,stroke:#FAF4DC,stroke-width:2px,color:#FAF4DC
    classDef amber fill:#FFA02E,stroke:#002B26,stroke-width:2px,color:#002B26,font-weight:bold
```

## Resumen del Stack Tecnológico

> Reemplazá los valores de la tabla con las tecnologías reales utilizadas en la plataforma.

| Capa | Tecnología utilizada | Rol principal |
| :--- | :--- | :--- |
| **Servidor de Red / Broker** | `[Ej. ChirpStack v4 / MQTT]` | Recepción de paquetes desde gateways y envío de downlinks |
| **Backend / API** | `[Ej. Node.js / FastAPI / Go]` | Decodificación de payload binario (15 B), reglas de negocio y API |
| **Base de Datos** | `[Ej. PostgreSQL + TimescaleDB / InfluxDB]` | Almacenamiento histórico de posiciones, batería y eventos |
| **Frontend / Dashboard** | `[Ej. React / Next.js / Vue]` | Mapa en vivo, historial de recorridos, alertas y control remoto |
| **Infraestructura** | `[Ej. Docker / VPS / Cloud]` | Contenedores, proxy inverso, SSL y monitoreo |

## Secciones Disponibles

- [Backend e Ingesta de Datos](backend.md)
- [Frontend y Visualización](frontend.md)
- [Infraestructura y Despliegue](infraestructura.md)
