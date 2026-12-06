# Backend e Ingesta de Datos

> Editá este archivo (`docs/plataforma/backend.md`) para documentar cómo funciona el backend, las tecnologías elegidas y el flujo de procesamiento que consideres importante mostrar.

## 1. Tecnologías y Frameworks

- **Lenguaje y runtime:** `[Completar, ej. TypeScript / Node.js 20 o Python 3.12]`
- **Framework principal:** `[Completar, ej. NestJS / Express / FastAPI]`
- **Base de datos y ORM:** `[Completar, ej. PostgreSQL + Prisma / TimescaleDB]`
- **Comunicación en tiempo real:** `[Completar, ej. MQTT / WebSockets / Server-Sent Events]`

## 2. Flujo de Ingesta y Decodificación

Describí brevemente cómo ingresan los mensajes desde el servidor de red hacia el backend:

1. Recepción del evento uplink (`fPort 10` para telemetría, `fPort 20` para ACKs).
2. Decodificación del contrato binario de **15 bytes** (coordenadas, altitud, HDOP, batería y tipo de fix).
3. Validación, persistencia en base de datos y emisión hacia el panel en vivo.
4. Evaluación de alertas (batería baja, inactividad prolongada, salida de geocerca).

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'lineColor': '#FFA02E', 'fontFamily': 'Plus Jakarta Sans, sans-serif'}}}%%
flowchart TD
    A["Payload Base64 / Hex"]:::dark --> B["Decoder Binario (15 B)"]:::green
    B --> C{"¿Tipo de trama?"}:::amber
    C -->|"fPort 10: Telemetría"| D["Guardar posición y métricas"]:::teal
    C -->|"fPort 20: ACK"| E["Actualizar estado del comando"]:::teal
    D --> F["Evaluar geocercas y alertas"]:::green
    D --> G["Publicar actualización al Frontend"]:::amber

    classDef dark fill:#002B26,stroke:#2DD4BF,stroke-width:2px,color:#FAF4DC
    classDef green fill:#00453D,stroke:#FFA02E,stroke-width:2px,color:#FAF4DC
    classDef teal fill:#0F766E,stroke:#FAF4DC,stroke-width:2px,color:#FAF4DC
    classDef amber fill:#FFA02E,stroke:#002B26,stroke-width:2px,color:#002B26,font-weight:bold
```

## 3. Endpoints / Eventos Principales

| Método / Tópico | Ruta / Canal | Descripción |
| :--- | :--- | :--- |
| `POST` | `/api/...` | `[Describir endpoint de ingesta o autenticación]` |
| `GET` | `/api/...` | `[Describir consulta de collares y telemetría]` |
| `POST` | `/api/...` | `[Describir envío de downlink de intervalo]` |

## 4. Decisiones Técnicas Destacadas

- `[Ej. Por qué eligieron determinada base de datos para series temporales]`
- `[Ej. Manejo de reintentos o deduplicación de paquetes]`
- `[Ej. Estrategia de seguridad y autenticación]`
