export type ArchitectureModeId =
  | "overview"
  | "telemetry"
  | "realtime"
  | "commands";

export type ArchitectureNodeId =
  | "pirka"
  | "gateway"
  | "chirpstack"
  | "emqx"
  | "event-worker"
  | "geofences"
  | "postgres"
  | "redis"
  | "fastapi"
  | "app"
  | "pending-command"
  | "command-worker";

export type ArchitectureEdgeId =
  | "pirka-gateway"
  | "gateway-chirpstack"
  | "chirpstack-emqx"
  | "emqx-event-worker"
  | "worker-postgres"
  | "worker-redis"
  | "redis-fastapi"
  | "fastapi-postgres"
  | "command-worker-postgres"
  | "postgres-command-record"
  | "fastapi-app"
  | "app-fastapi"
  | "fastapi-chirpstack-provisioning"
  | "worker-chirpstack-grpc"
  | "chirpstack-gateway"
  | "gateway-pirka";

export type ArchitectureConnectionKind =
  | "lorawan"
  | "mqtt"
  | "event"
  | "database"
  | "realtime"
  | "request"
  | "command"
  | "grpc";

export const architectureConnectionStyles = {
  telemetry: "Ingesta · LoRaWAN / MQTT",
  live: "Eventos en tiempo real",
  access: "Solicitudes y acceso a datos",
  control: "Control y despacho",
} as const;

type ConnectionStyle = keyof typeof architectureConnectionStyles;

export const architectureConnectionCategory: Record<ArchitectureConnectionKind, ConnectionStyle> = {
  lorawan: "telemetry",
  mqtt: "telemetry",
  event: "telemetry",
  database: "access",
  realtime: "live",
  request: "access",
  command: "control",
  grpc: "control",
};

export interface ArchitectureNode {
  id: ArchitectureNodeId;
  title: string;
  mapTitle?: string;
  subtitle: string;
  icon: string;
  variant: "device" | "network" | "service" | "storage" | "core" | "client" | "command" | "module";
  responsibility: string;
  technologies: string[];
  input: string;
  output: string;
}

export interface ArchitectureEdge {
  id: ArchitectureEdgeId;
  from: ArchitectureNodeId;
  to: ArchitectureNodeId;
  kind: ArchitectureConnectionKind;
  label: string;
  modes: ArchitectureModeId[];
  desktopPath: string;
  mobilePath: string;
}

export interface ArchitectureMode {
  id: ArchitectureModeId;
  label: string;
  description: string;
  nodes: ArchitectureNodeId[];
  edges: ArchitectureEdgeId[];
}

export interface SimulationStep {
  title: string;
  explanation: string;
  nodes: ArchitectureNodeId[];
  edges: ArchitectureEdgeId[];
}

export interface ArchitectureSimulation {
  id: "gps" | "geofence-exit";
  title: string;
  steps: SimulationStep[];
}

// Boxes and paths share the SVG coordinate system in each presentation.
type NodeBox = readonly [x: number, y: number, width: number, height: number];
type MapLayout = {
  width: number;
  height: number;
  backend: string;
  label: readonly [number, number];
  boxes: Record<Exclude<ArchitectureNodeId, "geofences">, NodeBox>;
};

export const architectureMapLayouts = {
  wide: {
    width: 1000,
    height: 530,
    backend: "M 430 327 Q 492 312 495 270 L 495 89 Q 495 49 535 48 L 794 47 Q 842 48 842 87 L 842 140 Q 842 166 811 168 L 706 168 Q 686 168 686 194 L 686 260 Q 684 311 632 339 Q 614 349 614 387 L 614 454 Q 614 478 588 482 L 448 482 Q 420 478 420 447 L 420 360 Q 420 336 430 327 Z",
    label: [515, 79],
    boxes: {
      pirka: [24, 158, 136, 77],
      gateway: [196, 110, 122, 63],
      chirpstack: [352, 64, 125, 61],
      emqx: [338, 199, 132, 60],
      "event-worker": [515, 154, 153, 109],
      fastapi: [697, 82, 128, 67],
      app: [853, 133, 125, 71],
      redis: [710, 215, 129, 65],
      postgres: [661, 365, 143, 65],
      "command-worker": [439, 382, 156, 76],
      "pending-command": [817, 405, 156, 66],
    },
  },
  flow: {
    width: 400,
    height: 1230,
    backend: "M 66 413 Q 66 376 100 376 H 298 Q 338 376 338 417 V 532 Q 338 555 305 555 H 110 Q 76 555 76 578 V 661 Q 76 680 105 680 H 277 Q 307 680 307 702 V 765 Q 307 786 275 786 H 109 Q 76 786 76 817 V 980 Q 76 1005 108 1005 H 282 Q 310 1005 310 1032 V 1090 Q 310 1119 278 1119 H 94 Q 66 1119 66 1092 Z",
    label: [93, 403],
    boxes: {
      pirka: [94, 30, 212, 68],
      gateway: [112, 128, 183, 57],
      chirpstack: [96, 214, 193, 58],
      emqx: [125, 301, 190, 55],
      "event-worker": [111, 423, 205, 112],
      redis: [139, 588, 192, 55],
      fastapi: [104, 700, 183, 65],
      app: [147, 816, 195, 60],
      postgres: [144, 925, 193, 58],
      "command-worker": [104, 1025, 189, 70],
      "pending-command": [166, 1140, 204, 58],
    },
  },
} satisfies Record<"wide" | "flow", MapLayout>;

export const architectureNodes: ArchitectureNode[] = [
  {
    id: "pirka",
    title: "Collar Pirka",
    subtitle: "GNSS · sensores",
    icon: "device",
    variant: "device",
    responsibility: "Obtiene posiciones GPS cuando corresponde, registra el estado del dispositivo y transmite telemetría compacta. También recibe comandos y devuelve ACK de aplicación.",
    technologies: ["GNSS", "LoRaWAN", "Protocolo binario"],
    input: "Señales de satélite, movimiento y comandos downlink.",
    output: "Ubicación y estado por uplink; ACK de comandos.",
  },
  {
    id: "gateway",
    title: "Gateway",
    subtitle: "LoRaWAN",
    icon: "antenna",
    variant: "network",
    responsibility: "Recibe las tramas LoRaWAN de los collares y las reenvía a la infraestructura de red. En sentido inverso transmite los downlinks recibidos.",
    technologies: ["Gateway LoRaWAN", "Radio sub-GHz"],
    input: "Tramas de radio desde los dispositivos.",
    output: "Tráfico LoRaWAN hacia ChirpStack y downlinks hacia el campo.",
  },
  {
    id: "chirpstack",
    title: "ChirpStack",
    subtitle: "Red LoRaWAN",
    icon: "network",
    variant: "network",
    responsibility: "Gestiona dispositivos y sesiones LoRaWAN, recibe uplinks desde los gateways, publica eventos al broker MQTT y encola downlinks en su cola de dispositivos.",
    technologies: ["ChirpStack", "LoRaWAN", "Device Queue API"],
    input: "Uplinks desde gateways y solicitudes gRPC de enqueue.",
    output: "Eventos MQTT para el backend y downlinks para gateways.",
  },
  {
    id: "emqx",
    title: "EMQX Cloud",
    subtitle: "Broker MQTT",
    icon: "broker",
    variant: "network",
    responsibility: "Transporta eventos publicados por ChirpStack hasta el worker que consume telemetría. EMQX Cloud es el broker utilizado por la plataforma.",
    technologies: ["EMQX Cloud", "MQTT"],
    input: "Eventos de uplink de ChirpStack.",
    output: "Mensajes MQTT consumidos por el worker de eventos.",
  },
  {
    id: "event-worker",
    title: "Telemetry Event Worker",
    subtitle: "Ingesta MQTT",
    icon: "worker",
    variant: "service",
    responsibility: "Proceso independiente que consume y deduplica eventos MQTT, valida y decodifica telemetría, asocia dispositivos con animales, procesa ubicaciones y evalúa geocercas. Persiste los cambios y publica actualizaciones realtime después del commit.",
    technologies: ["Python", "SQLAlchemy async", "Worker MQTT"],
    input: "Eventos MQTT y payload de telemetría.",
    output: "Ubicaciones, eventos y comandos persistidos; publicaciones post-commit en Redis.",
  },
  {
    id: "geofences",
    title: "Geocercas y eventos",
    subtitle: "Módulo interno de dominio",
    icon: "geofence",
    variant: "module",
    responsibility: "Capacidad interna del Telemetry Event Worker: compara ubicaciones con geocercas asignadas y estados previos para detectar transiciones como EXITED, RETURNED o NEAR_LIMIT. No es un proceso independiente.",
    technologies: ["PostGIS", "GeoAlchemy", "Reglas de dominio"],
    input: "Ubicación validada y estado previo del activo.",
    output: "Estados y eventos de dominio; puede generar comandos para persistir.",
  },
  {
    id: "postgres",
    title: "PostgreSQL",
    subtitle: "PostGIS · SQL",
    icon: "database",
    variant: "storage",
    responsibility: "Persiste las ubicaciones, los eventos de geocerca, los estados espaciales y los comandos con su estado de entrega.",
    technologies: ["PostgreSQL", "PostGIS", "SQLAlchemy async"],
    input: "Ubicaciones, estados, eventos y comandos.",
    output: "Datos confirmados para consultas, procesos y distribución realtime.",
  },
  {
    id: "redis",
    title: "Redis Pub/Sub",
    mapTitle: "Redis",
    subtitle: "Pub/Sub",
    icon: "realtime",
    variant: "storage",
    responsibility: "Infraestructura compartida. Recibe del Telemetry Event Worker las actualizaciones publicadas después del commit y las entrega por Pub/Sub a FastAPI.",
    technologies: ["Redis 7", "Pub/Sub"],
    input: "Evento de ubicación publicado después del commit.",
    output: "Eventos de ubicación a FastAPI.",
  },
  {
    id: "fastapi",
    title: "FastAPI",
    subtitle: "Proceso · REST · WebSocket",
    icon: "api",
    variant: "core",
    responsibility: "Atiende las consultas de la aplicación, gestiona dispositivos, animales y geocercas, y ofrece analítica espacial histórica. Consume actualizaciones de Redis y consulta PostgreSQL.",
    technologies: ["Python", "FastAPI", "REST", "WebSocket"],
    input: "Solicitudes REST de la PWA, eventos Pub/Sub y operaciones de plataforma.",
    output: "Respuestas REST, actualizaciones en tiempo real y operaciones persistidas en PostgreSQL.",
  },
  {
    id: "app",
    title: "Aplicación web",
    subtitle: "PWA · mapa",
    icon: "map",
    variant: "client",
    responsibility: "Permite consultar ubicaciones y operar activos desde una PWA, con mapa, geocercas, estados y alertas.",
    technologies: ["React", "TypeScript", "MapLibre", "WebSocket"],
    input: "Respuestas REST y actualizaciones WebSocket desde FastAPI.",
    output: "Solicitudes REST a FastAPI; no se conecta directamente a Redis ni PostgreSQL.",
  },
  {
    id: "pending-command",
    title: "Comando pendiente",
    subtitle: "Registro PENDING",
    icon: "command",
    variant: "command",
    responsibility: "Registro de comando almacenado en PostgreSQL con secuencia, payload, estado PENDING y vencimiento. No es una cola externa ni un servicio.",
    technologies: ["Registro PostgreSQL", "Estado PENDING"],
    input: "Comando generado por la lógica de dominio o una solicitud atendida por FastAPI.",
    output: "Registro que reclama y actualiza el Command Dispatcher Worker mediante SQL.",
  },
  {
    id: "command-worker",
    title: "Command Dispatcher Worker",
    mapTitle: "Command Dispatcher",
    subtitle: "Proceso independiente",
    icon: "dispatch",
    variant: "service",
    responsibility: "Proceso independiente que consulta y reclama registros pendientes en PostgreSQL, aplica vencimientos, solicita el enqueue del downlink por gRPC a ChirpStack y actualiza el estado del despacho. El enqueue no garantiza entrega ni ejecución.",
    technologies: ["Python", "Worker", "gRPC client"],
    input: "Registros de comandos PENDING reclamados mediante SQL.",
    output: "Solicitud gRPC de enqueue y estado de despacho actualizado en PostgreSQL.",
  },
];

export const architectureEdges: ArchitectureEdge[] = [
  {
    id: "pirka-gateway",
    from: "pirka",
    to: "gateway",
    kind: "lorawan",
    label: "Uplink LoRaWAN",
    modes: ["overview", "telemetry", "commands"],
    desktopPath: "M 160 176 C 177 176 180 147 196 147",
    mobilePath: "M 210 98 C 211 109 224 113 224 128",
  },
  {
    id: "gateway-chirpstack",
    from: "gateway",
    to: "chirpstack",
    kind: "lorawan",
    label: "Uplink",
    modes: ["overview", "telemetry", "commands"],
    desktopPath: "M 318 129 C 334 129 337 105 352 105",
    mobilePath: "M 216 185 C 217 198 204 202 204 214",
  },
  {
    id: "chirpstack-emqx",
    from: "chirpstack",
    to: "emqx",
    kind: "mqtt",
    label: "Eventos",
    modes: ["overview", "telemetry", "commands"],
    desktopPath: "M 419 125 C 428 149 402 171 402 199",
    mobilePath: "M 222 272 C 222 286 234 287 234 301",
  },
  {
    id: "emqx-event-worker",
    from: "emqx",
    to: "event-worker",
    kind: "mqtt",
    label: "MQTT",
    modes: ["overview", "telemetry", "commands"],
    desktopPath: "M 470 227 C 493 227 491 204 515 204",
    mobilePath: "M 144 356 C 129 377 86 369 86 412 Q 86 460 111 464",
  },
  {
    id: "worker-postgres",
    from: "event-worker",
    to: "postgres",
    kind: "database",
    label: "SQL · persistencia",
    modes: ["overview", "telemetry", "realtime", "commands"],
    desktopPath: "M 609 263 C 617 319 688 320 703 365",
    mobilePath: "M 170 535 C 171 563 101 553 100 592 V 917 Q 100 949 144 949",
  },
  {
    id: "worker-redis",
    from: "event-worker",
    to: "redis",
    kind: "realtime",
    label: "Publica post-commit",
    modes: ["overview", "realtime"],
    desktopPath: "M 668 189 C 691 191 683 242 710 242",
    mobilePath: "M 237 535 C 238 558 244 568 244 588",
  },
  {
    id: "redis-fastapi",
    from: "redis",
    to: "fastapi",
    kind: "realtime",
    label: "Eventos Pub/Sub a suscriptores",
    modes: ["overview", "realtime"],
    desktopPath: "M 745 215 C 728 190 728 169 738 149",
    mobilePath: "M 197 643 C 190 669 171 671 171 700",
  },
  {
    id: "fastapi-postgres",
    from: "fastapi",
    to: "postgres",
    kind: "database",
    label: "SQL · consultas y operaciones",
    modes: ["overview", "realtime", "commands"],
    desktopPath: "M 813 149 C 820 180 863 208 863 262 C 863 320 818 352 804 379",
    mobilePath: "M 287 730 C 318 730 371 750 371 794 V 920 Q 371 947 337 947",
  },
  {
    id: "command-worker-postgres",
    from: "command-worker",
    to: "postgres",
    kind: "database",
    label: "SQL · reclamar / actualizar",
    modes: ["overview", "commands"],
    desktopPath: "M 595 412 C 621 412 634 396 661 396",
    mobilePath: "M 196 1025 C 193 1009 203 1001 211 983",
  },
  {
    id: "postgres-command-record",
    from: "postgres",
    to: "pending-command",
    kind: "database",
    label: "Registro PENDING",
    modes: ["commands"],
    desktopPath: "M 787 430 Q 800 440 817 440",
    mobilePath: "M 337 968 C 365 971 385 989 385 1025 V 1124 Q 385 1158 370 1160",
  },
  {
    id: "fastapi-app",
    from: "fastapi",
    to: "app",
    kind: "realtime",
    label: "WebSocket",
    modes: ["overview", "realtime"],
    desktopPath: "M 825 104 C 850 101 892 105 892 133",
    mobilePath: "M 223 765 C 226 791 207 792 207 816",
  },
  {
    id: "app-fastapi",
    from: "app",
    to: "fastapi",
    kind: "request",
    label: "HTTP / REST",
    modes: ["overview", "realtime", "commands"],
    desktopPath: "M 853 162 C 839 162 849 131 825 131",
    mobilePath: "M 247 816 C 245 790 263 791 263 765",
  },
  {
    id: "fastapi-chirpstack-provisioning",
    from: "fastapi",
    to: "chirpstack",
    kind: "grpc",
    label: "Provisioning · gRPC",
    modes: [],
    desktopPath: "M 735 82 C 720 25 565 25 477 86",
    mobilePath: "M 287 717 Q 378 693 378 640 V 299 Q 378 241 289 241",
  },
  {
    id: "worker-chirpstack-grpc",
    from: "command-worker",
    to: "chirpstack",
    kind: "grpc",
    label: "gRPC · Enqueue",
    modes: ["overview", "commands"],
    desktopPath: "M 439 418 C 310 418 278 368 278 297 V 227 C 278 196 305 187 335 174 Q 369 158 376 125",
    mobilePath: "M 104 1062 Q 34 1055 34 996 V 285 Q 34 248 96 248",
  },
  {
    id: "chirpstack-gateway",
    from: "chirpstack",
    to: "gateway",
    kind: "command",
    label: "Downlink",
    modes: ["overview", "commands"],
    desktopPath: "M 352 77 C 323 72 276 77 270 110",
    mobilePath: "M 166 214 C 167 202 156 198 156 185",
  },
  {
    id: "gateway-pirka",
    from: "gateway",
    to: "pirka",
    kind: "command",
    label: "LoRaWAN · Downlink",
    modes: ["overview", "commands"],
    desktopPath: "M 196 164 C 181 166 185 204 160 204",
    mobilePath: "M 172 128 C 175 115 167 112 166 98",
  },
];

export const architectureModes: ArchitectureMode[] = [
  {
    id: "overview",
    label: "Vista general",
    description: "El backend se compone de FastAPI y dos workers independientes. La infraestructura compartida persiste datos y distribuye eventos; la PWA se comunica solo con FastAPI.",
    nodes: architectureNodes.filter((node) => node.id !== "pending-command").map((node) => node.id),
    edges: architectureEdges.filter((edge) => edge.modes.includes("overview")).map((edge) => edge.id),
  },
  {
    id: "telemetry",
    label: "Ingesta de telemetría",
    description: "La telemetría viaja por LoRaWAN y MQTT hasta el Telemetry Event Worker, que valida, deduplica, procesa la ubicación, evalúa geocercas y persiste los cambios.",
    nodes: ["pirka", "gateway", "chirpstack", "emqx", "event-worker", "geofences", "postgres"],
    edges: architectureEdges.filter((edge) => edge.modes.includes("telemetry")).map((edge) => edge.id),
  },
  {
    id: "realtime",
    label: "Geocercas y tiempo real",
    description: "Después de guardar una ubicación, el worker publica la actualización en Redis. FastAPI recibe el evento y lo distribuye a la aplicación web.",
    nodes: ["event-worker", "geofences", "postgres", "redis", "fastapi", "app"],
    edges: architectureEdges.filter((edge) => edge.modes.includes("realtime")).map((edge) => edge.id),
  },
  {
    id: "commands",
    label: "Despacho de comandos",
    description: "La lógica de dominio persiste el comando en PostgreSQL. El Command Dispatcher Worker lo reclama y solicita a ChirpStack el enqueue por gRPC; el downlink puede esperar una ventana LoRaWAN.",
    nodes: ["app", "fastapi", "event-worker", "geofences", "postgres", "pending-command", "command-worker", "chirpstack", "gateway", "pirka", "emqx"],
    edges: architectureEdges.filter((edge) => edge.modes.includes("commands")).map((edge) => edge.id),
  },
];

export const architectureSimulations: ArchitectureSimulation[] = [
  {
    id: "gps",
    title: "Simular ubicación GPS",
    steps: [
      {
        title: "1 / 10 · El collar obtiene una posición",
        explanation: "Pirka obtiene una posición GNSS y prepara un reporte de ubicación. Esta escena es ilustrativa y no consulta ningún dispositivo.",
        nodes: ["pirka"],
        edges: [],
      },
      {
        title: "2 / 10 · Uplink por LoRaWAN",
        explanation: "La trama de telemetría viaja por radio desde el collar hasta el gateway de campo.",
        nodes: ["pirka", "gateway"],
        edges: ["pirka-gateway"],
      },
      {
        title: "3 / 10 · ChirpStack recibe el uplink",
        explanation: "La infraestructura LoRaWAN recibe y procesa el uplink; ChirpStack prepara el evento de dispositivo.",
        nodes: ["gateway", "chirpstack"],
        edges: ["gateway-chirpstack"],
      },
      {
        title: "4 / 10 · Evento publicado por MQTT",
        explanation: "ChirpStack publica los datos del uplink al broker EMQX Cloud mediante MQTT.",
        nodes: ["chirpstack", "emqx"],
        edges: ["chirpstack-emqx"],
      },
      {
        title: "5 / 10 · El worker procesa la telemetría",
        explanation: "El worker consume el evento, valida su contenido y decodifica la ubicación antes de ingresarla al dominio.",
        nodes: ["emqx", "event-worker"],
        edges: ["emqx-event-worker"],
      },
      {
        title: "6 / 10 · Evaluación dentro del worker",
        explanation: "El Telemetry Event Worker asocia el dispositivo, procesa la ubicación y evalúa geocercas como parte de su lógica de dominio.",
        nodes: ["event-worker", "geofences"],
        edges: [],
      },
      {
        title: "7 / 10 · Persistencia en PostgreSQL",
        explanation: "El Telemetry Event Worker persiste la ubicación, los estados y eventos de dominio en PostgreSQL y confirma la transacción.",
        nodes: ["event-worker", "postgres"],
        edges: ["worker-postgres"],
      },
      {
        title: "8 / 10 · Publicación post-commit en Redis",
        explanation: "Después del commit, el worker publica la ubicación en Redis Pub/Sub. La publicación sale del proceso worker, nunca de PostgreSQL.",
        nodes: ["event-worker", "redis"],
        edges: ["worker-redis"],
      },
      {
        title: "9 / 10 · FastAPI consume Pub/Sub",
        explanation: "FastAPI recibe el evento de ubicación a través de Redis Pub/Sub.",
        nodes: ["redis", "fastapi"],
        edges: ["redis-fastapi"],
      },
      {
        title: "10 / 10 · FastAPI actualiza la PWA",
        explanation: "FastAPI envía la ubicación a la aplicación por WebSocket; la PWA actualiza el mapa sin conectarse directamente a Redis.",
        nodes: ["fastapi", "app"],
        edges: ["fastapi-app"],
      },
    ],
  },
  {
    id: "geofence-exit",
    title: "Simular salida de geocerca",
    steps: [
      {
        title: "1 / 9 · Se recibe una nueva ubicación",
        explanation: "ChirpStack entrega el evento de uplink al broker MQTT y el worker recibe la telemetría. La secuencia no usa ubicaciones reales.",
        nodes: ["chirpstack", "emqx", "event-worker"],
        edges: ["chirpstack-emqx", "emqx-event-worker"],
      },
      {
        title: "2 / 9 · Evaluación espacial",
        explanation: "El Telemetry Event Worker evalúa las geocercas como módulo interno de dominio para el activo asociado al dispositivo.",
        nodes: ["event-worker", "geofences"],
        edges: [],
      },
      {
        title: "3 / 9 · Se detecta la transición EXITED",
        explanation: "La lógica de dominio compara la posición actual con el estado previo; si corresponde, detecta la transición EXITED.",
        nodes: ["event-worker", "geofences"],
        edges: [],
      },
      {
        title: "4 / 9 · Evento y estado se guardan",
        explanation: "El evento de geocerca y la nueva ubicación forman parte del procesamiento persistido. El evento de entrada de ChirpStack se había guardado antes para deduplicación.",
        nodes: ["event-worker", "geofences", "postgres"],
        edges: ["worker-postgres"],
      },
      {
        title: "5 / 9 · Se genera un comando condicional",
        explanation: "Si la transición y configuración lo requieren, la lógica del worker genera comandos y los guarda en PostgreSQL con estado PENDING.",
        nodes: ["event-worker", "geofences", "postgres", "pending-command"],
        edges: ["worker-postgres", "postgres-command-record"],
      },
      {
        title: "6 / 9 · El dispatcher reclama el comando",
        explanation: "El Command Dispatcher Worker reclama comandos pendientes y no vencidos desde la base de datos.",
        nodes: ["postgres", "pending-command", "command-worker"],
        edges: ["command-worker-postgres", "postgres-command-record"],
      },
      {
        title: "7 / 9 · Enqueue gRPC en ChirpStack",
        explanation: "El dispatcher solicita a ChirpStack que encole el downlink y actualiza el estado del despacho en PostgreSQL. El enqueue no confirma recepción ni ejecución.",
        nodes: ["command-worker", "chirpstack", "postgres"],
        edges: ["worker-chirpstack-grpc", "command-worker-postgres"],
      },
      {
        title: "8 / 9 · Downlink por LoRaWAN",
        explanation: "ChirpStack programa el downlink para una oportunidad de transmisión LoRaWAN. El despacho no implica entrega ni ejecución confirmada; la simulación no envía comandos reales.",
        nodes: ["chirpstack", "gateway", "pirka"],
        edges: ["chirpstack-gateway", "gateway-pirka"],
      },
      {
        title: "9 / 9 · Las confirmaciones vuelven por MQTT",
        explanation: "Si el dispositivo devuelve un ACK de aplicación, ChirpStack publica el evento por MQTT y el Telemetry Event Worker lo procesa. El enqueue por sí solo no es una confirmación.",
        nodes: ["chirpstack", "emqx", "event-worker"],
        edges: ["chirpstack-emqx", "emqx-event-worker"],
      },
    ],
  },
];

export const architectureIconPaths: Record<string, string> = {
  device: "M12 2 19 5v6c0 5-3 8-7 11-4-3-7-6-7-11V5l7-3Zm0 5v7m-3.5-3.5h7",
  antenna: "M12 21v-7m-4 7h8m-4-7 0-11m-5 5a7 7 0 0 1 0 12m10-12a7 7 0 0 0 0 12m-14-16a12 12 0 0 0 0 20m18-20a12 12 0 0 1 0 20",
  network: "M5 4h14v5H5zM5 15h14v5H5zM12 9v6m-4-3h8",
  broker: "M4 8a11 11 0 0 1 16 0M7 11a7 7 0 0 1 10 0m-7 3a3 3 0 0 1 4 0m-2 3h.01",
  worker: "M5 4h14v5H5zM5 15h14v5H5zM8 6.5h.01M8 17.5h.01M12 9v6",
  geofence: "M12 2 21 7v10l-9 5-9-5V7l9-5Zm-4 9 3 3 6-6",
  database: "M4 5c0-2 3.6-3 8-3s8 1 8 3-3.6 3-8 3-8-1-8-3Zm0 0v14c0 2 3.6 3 8 3s8-1 8-3V5m-16 7c0 2 3.6 3 8 3s8-1 8-3",
  realtime: "M3 8a13 13 0 0 1 18 0M6 12a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0m-3 4h.01",
  api: "M8 5 3 12l5 7m8-14 5 7-5 7m-3-16-2 18",
  map: "M3 6 9 3l6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15m-9-9h.01",
  command: "M5 4h14v5H5zM5 15h14v5H5zM9 6.5h6m-6 11h6m-5-8 2 2 2-2m-4 5 2-2 2 2",
  dispatch: "M4 12h12m-5-5 5 5-5 5m2-13h7v16h-7",
};
