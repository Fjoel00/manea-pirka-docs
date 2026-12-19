export type FirmwareNodeId =
  | "accelerometer"
  | "gnss"
  | "battery"
  | "scheduler"
  | "telemetry"
  | "memory"
  | "lorawan"
  | "gateway";

export type FirmwareEdgeId =
  | "accelerometer-scheduler"
  | "gnss-scheduler"
  | "gnss-telemetry"
  | "battery-scheduler"
  | "battery-telemetry"
  | "scheduler-telemetry"
  | "telemetry-memory"
  | "telemetry-lorawan"
  | "memory-lorawan"
  | "lorawan-gateway";

export type FirmwareModeId = "overview" | "bypass" | "gnss" | "commands";

export const firmwareModes: {
  id: FirmwareModeId;
  label: string;
  description: string;
  nodes: FirmwareNodeId[];
  edges: FirmwareEdgeId[];
}[] = [
  {
    id: "overview",
    label: "Vista general",
    description: "Los bloques se activan por eventos; el estado de base es reposo profundo STOP2.",
    nodes: ["accelerometer", "gnss", "battery", "scheduler", "telemetry", "memory", "lorawan", "gateway"],
    edges: [
      "accelerometer-scheduler", "gnss-scheduler", "gnss-telemetry",
      "battery-scheduler", "battery-telemetry", "scheduler-telemetry",
      "telemetry-memory", "telemetry-lorawan", "memory-lorawan", "lorawan-gateway",
    ],
  },
  {
    id: "bypass",
    label: "Ahorro · bypass",
    description: "Sin movimiento y con batería en rango, el GNSS queda apagado. El reporte en fPort 10 reutiliza la última posición válida.",
    nodes: ["accelerometer", "battery", "scheduler", "telemetry", "memory", "lorawan", "gateway"],
    edges: [
      "accelerometer-scheduler", "battery-scheduler", "battery-telemetry",
      "scheduler-telemetry", "telemetry-memory", "telemetry-lorawan",
      "memory-lorawan", "lorawan-gateway",
    ],
  },
  {
    id: "gnss",
    label: "Posición · GNSS",
    description: "Ante movimiento, el planificador verifica la batería, solicita una posición y detiene la adquisición al alcanzar el criterio HDOP.",
    nodes: ["accelerometer", "gnss", "battery", "scheduler", "telemetry", "lorawan", "gateway"],
    edges: [
      "accelerometer-scheduler", "gnss-scheduler", "gnss-telemetry",
      "battery-scheduler", "battery-telemetry", "scheduler-telemetry",
      "telemetry-lorawan", "lorawan-gateway",
    ],
  },
  {
    id: "commands",
    label: "Control remoto",
    description: "El firmware valida el intervalo recibido en fPort 10, lo guarda en Flash con CRC32 y encola un ACK en fPort 20.",
    nodes: ["battery", "scheduler", "telemetry", "memory", "lorawan", "gateway"],
    edges: [
      "battery-scheduler", "battery-telemetry", "scheduler-telemetry",
      "telemetry-memory", "telemetry-lorawan", "memory-lorawan", "lorawan-gateway",
    ],
  },
];

export const firmwareEdges: {
  id: FirmwareEdgeId;
  from: FirmwareNodeId;
  to: FirmwareNodeId;
  path: string;
  mobile: "vertical" | { side: "left" | "right"; lane: number; start: number; end: number };
  direction: "forward" | "both";
  title: string;
}[] = [
  { id: "accelerometer-scheduler", from: "accelerometer", to: "scheduler", path: "M 255 103 C 294 103 294 78 334 78", mobile: { side: "left", lane: 1, start: .5, end: .28 }, direction: "forward", title: "Evento de movimiento o fuga" },
  { id: "gnss-scheduler", from: "gnss", to: "scheduler", path: "M 255 212 C 311 212 278 102 334 102", mobile: { side: "left", lane: 0, start: .5, end: .58 }, direction: "both", title: "Encendido a demanda o bypass" },
  { id: "gnss-telemetry", from: "gnss", to: "telemetry", path: "M 255 241 C 294 241 294 220 334 220", mobile: { side: "right", lane: 1, start: .5, end: .28 }, direction: "forward", title: "Posición y precisión HDOP" },
  { id: "battery-scheduler", from: "battery", to: "scheduler", path: "M 255 337 C 326 337 262 128 334 128", mobile: "vertical", direction: "forward", title: "Verificación de batería y guardia de carga" },
  { id: "battery-telemetry", from: "battery", to: "telemetry", path: "M 255 366 C 311 366 278 265 334 265", mobile: { side: "right", lane: 0, start: .5, end: .54 }, direction: "forward", title: "Tensión de batería en mV" },
  { id: "scheduler-telemetry", from: "scheduler", to: "telemetry", path: "M 500 157 V 181", mobile: "vertical", direction: "both", title: "Disparo de reporte y actualización del intervalo" },
  { id: "telemetry-memory", from: "telemetry", to: "memory", path: "M 500 303 V 332", mobile: "vertical", direction: "both", title: "Persistencia del intervalo con CRC32" },
  { id: "telemetry-lorawan", from: "telemetry", to: "lorawan", path: "M 664 214 C 705 214 705 168 746 168", mobile: { side: "left", lane: 0, start: .65, end: .44 }, direction: "both", title: "Uplink, downlink y confirmación de aplicación" },
  { id: "memory-lorawan", from: "memory", to: "lorawan", path: "M 664 359 C 715 359 694 230 746 230", mobile: "vertical", direction: "both", title: "Restauración de sesión tras reinicio" },
  { id: "lorawan-gateway", from: "lorawan", to: "gateway", path: "M 860.5 275 V 328", mobile: "vertical", direction: "forward", title: "Enlace RF rural hacia gateway y plataforma" },
];

export type FirmwareSimulationId = "bypass" | "commands";

export const firmwareSimulations: {
  id: FirmwareSimulationId;
  title: string;
  steps: { title: string; explanation: string; nodes: FirmwareNodeId[]; edges: FirmwareEdgeId[] }[];
}[] = [
  {
    id: "bypass",
    title: "Ciclo con bypass inercial",
    steps: [
      { title: "Reposo profundo", explanation: "El collar permanece en STOP2, con un consumo de 26 µA medido en banco.", nodes: ["scheduler"], edges: [] },
      { title: "Despertar por RTC", explanation: "El reloj RTC despierta al planificador al cumplirse el intervalo configurado.", nodes: ["scheduler"], edges: [] },
      { title: "Revisar movimiento y batería", explanation: "El acelerómetro no detecta desplazamiento y la batería está dentro del rango seguro.", nodes: ["accelerometer", "battery", "scheduler"], edges: ["accelerometer-scheduler", "battery-scheduler"] },
      { title: "Omitir una nueva posición", explanation: "El planificador aplica el bypass inercial: deja el GNSS apagado y conserva la última posición válida.", nodes: ["scheduler"], edges: [] },
      { title: "Empaquetar el reporte", explanation: "Telemetría prepara 16 B en fPort 10 con la última posición válida y el estado de bypass.", nodes: ["scheduler", "telemetry"], edges: ["scheduler-telemetry"] },
      { title: "Transmitir y volver a reposo", explanation: "LoRaWAN transmite al gateway, abre las ventanas RX1/RX2 y el collar vuelve a STOP2.", nodes: ["scheduler", "telemetry", "lorawan", "gateway"], edges: ["scheduler-telemetry", "telemetry-lorawan", "lorawan-gateway"] },
    ],
  },
  {
    id: "commands",
    title: "Cambio remoto de intervalo",
    steps: [
      { title: "Abrir ventanas de recepción", explanation: "Tras un uplink, LoRaWAN abre las ventanas RX1 y RX2 para recibir comandos.", nodes: ["telemetry", "lorawan", "gateway"], edges: ["telemetry-lorawan", "lorawan-gateway"] },
      { title: "Recibir el downlink", explanation: "El collar recibe 7 B en fPort 10 con el nuevo intervalo de reporte.", nodes: ["lorawan", "telemetry"], edges: ["telemetry-lorawan"] },
      { title: "Validar el comando", explanation: "El firmware verifica el rango del intervalo y descarta secuencias duplicadas.", nodes: ["telemetry"], edges: [] },
      { title: "Guardar el nuevo intervalo", explanation: "La memoria Flash NVM guarda el valor con CRC32 para verificar su integridad.", nodes: ["telemetry", "memory"], edges: ["telemetry-memory"] },
      { title: "Reprogramar y confirmar", explanation: "El planificador actualiza el RTC y encola un ACK de 5 B en fPort 20 para el siguiente uplink.", nodes: ["scheduler", "telemetry", "lorawan"], edges: ["scheduler-telemetry", "telemetry-lorawan"] },
    ],
  },
];

export const firmwareIcons: Record<FirmwareNodeId, string> = {
  accelerometer: "M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83M12 8v8m-4-4h8",
  gnss: "M12 21s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  battery: "M3 7h16v10H3zM21 10v4M7 10v4m4-4v4m4-4v4",
  scheduler: "M12 3v3m0 12v3M3 12h3m12 0h3M12 12l4-3m3 3a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
  telemetry: "M4 5h16v14H4zM8 9h8m-8 4h8m-8 3h5",
  memory: "M5 3h14v18H5zM9 7h6v4H9zm0 8h2m2 0h2m-6 3h2m2 0h2",
  lorawan: "M12 21v-7m-4 7h8m-4-7 0-11m-5 5a7 7 0 0 0 0 10m10-10a7 7 0 0 1 0 10m-14-15a12 12 0 0 0 0 20m18-20a12 12 0 0 1 0 20",
  gateway: "M4 8a11 11 0 0 1 16 0M7 11a7 7 0 0 1 10 0m-7 3a3 3 0 0 1 4 0m-2 3v1m-5 3h10",
};
