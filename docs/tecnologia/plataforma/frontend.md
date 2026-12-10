# Frontend y visualización

La aplicación de Manea es una PWA web de una sola página, pensada para uso en
escritorio y en dispositivos móviles. Está construida con React, TypeScript y
Vite y consume la API FastAPI del backend.

## Stack implementado

| Área | Tecnología | Uso |
| :--- | :--- | :--- |
| Aplicación | React 18, TypeScript y Vite | Interfaz y compilación |
| Estilos | Tailwind CSS | Diseño adaptable y componentes visuales |
| Mapas | MapLibre GL y `react-map-gl` | Mapa de ubicaciones, geocercas y referencias |
| Datos remotos | TanStack Query | Consultas, caché y actualización de datos |
| Navegación | React Router | Navegación entre secciones de la aplicación |

## Funcionalidades disponibles

- **Mapa:** muestra últimas ubicaciones de dispositivos y permite ver geocercas,
  estados de activos, nivel de batería cuando está disponible y puntos de
  referencia configurables.
- **Geocercas:** creación y edición visual desde el mapa, asignación a activos o
  rodeos, activación y consulta de estados.
- **Animales y rodeos:** registro de animales, asociación con collares y
  organización en grupos.
- **Collares y dispositivos:** consulta, detalle y asignación; las acciones de
  aprovisionamiento se encuentran en el área de administración.
- **Alertas:** eventos de geocerca, notificaciones y filtros por período,
  relevancia y tipo de evento.
- **Mapas de calor:** consulta de analítica espacial histórica desde el módulo
  de mapas de calor.
- **Administración:** gestión de dispositivos, clientes y usuarios.

La interfaz combina los eventos recibidos por WebSocket con la consulta de
últimas ubicaciones vía API. La batería se muestra cuando viene en los datos;
no se presenta como una serie histórica o una predicción de autonomía. Aunque
el backend dispone de despacho de comandos, la interfaz revisada no expone un
flujo de usuario para cambiar el intervalo de reporte.

[Volvé a Plataforma para ver cómo se conectan los componentes](index.md).
