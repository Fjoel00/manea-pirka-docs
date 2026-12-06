# Infraestructura y Despliegue

> Editá este archivo (`docs/plataforma/infraestructura.md`) para documentar cómo se aloja, despliega y monitorea la plataforma en producción.

## 1. Arquitectura de Despliegue

- **Proveedor / Entorno:** `[Completar, ej. VPS / AWS / Railway / DigitalOcean]`
- **Contenedores y orquestación:** `[Completar, ej. Docker / Docker Compose]`
- **Proxy inverso y TLS:** `[Completar, ej. Nginx / Caddy / Traefik]`
- **CI/CD:** `[Completar, ej. GitHub Actions]`

## 2. Servicios Activos

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'lineColor': '#FFA02E', 'fontFamily': 'Plus Jakarta Sans, sans-serif'}}}%%
flowchart TB
    USR["Productor / Usuario"]:::amber -->|"HTTPS"| RP["Proxy Inverso + SSL"]:::dark
    RP --> FE["Contenedor Frontend"]:::green
    RP --> BE["Contenedor Backend API"]:::green
    BE --> DB[("Base de Datos")]:::teal
    NS["Servidor de Red"]:::dark -->|"Webhook / MQTT"| BE

    classDef dark fill:#002B26,stroke:#2DD4BF,stroke-width:2px,color:#FAF4DC
    classDef green fill:#00453D,stroke:#FFA02E,stroke-width:2px,color:#FAF4DC
    classDef teal fill:#0F766E,stroke:#FAF4DC,stroke-width:2px,color:#FAF4DC
    classDef amber fill:#FFA02E,stroke:#002B26,stroke-width:2px,color:#002B26,font-weight:bold
```

## 3. Monitoreo y Respaldos

- **Logs y métricas:** `[Completar, ej. Grafana / Prometheus / Uptime Kuma]`
- **Backups automáticos:** `[Completar, ej. snapshots diarios de base de datos]`
