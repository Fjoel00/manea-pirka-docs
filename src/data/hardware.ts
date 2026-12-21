import images from "./hardware-images.json";

export const hardwareBase = `${import.meta.env.BASE_URL.replace(/\/?$/, "/")}assets/hardware/`;
export const hardwareImages = images;
export const scene = { x: 340, y: -10, width: 1240, height: 1920 };

type PartId = keyof typeof images.parts;
type PartCopy = {
  name: string;
  detail: string;
  relation: string;
  motion: [number, number];
  anchor: [number, number];
  side: "left" | "right";
};

const partCopy: Record<PartId, PartCopy> = {
  "top-enclosure": {
    name: "Tapa superior",
    detail: "Cierra el alojamiento de la electrónica. Lleva el logo de Manea en bajorrelieve y no tiene recorte USB-C.",
    relation: "Los tornillos sujetan la tapa contra la base y comprimen la junta perimetral.",
    motion: [0.01, 0.83], anchor: [1210, 390], side: "right",
  },
  fasteners: {
    name: "Tornillos de cierre",
    detail: "Seis tornillos M3 mantienen unidas la tapa y la base del dispositivo.",
    relation: "Distribuyen la sujeción alrededor de la junta para mantener el cierre.",
    motion: [0, 0.79], anchor: [990, 90], side: "left",
  },
  seals: {
    name: "Junta perimetral",
    detail: "Un O-ring de 2 mm recorre el contorno de la carcasa.",
    relation: "Queda entre la tapa y la base. El render muestra el diseño del cierre, no un grado de protección certificado.",
    motion: [0.16, 0.9], anchor: [632, 603], side: "left",
  },
  pcb: {
    name: "Placa electrónica",
    detail: "La PCB propia de Pirka v1.0 reúne procesamiento, radio, posicionamiento, detección de movimiento y alimentación.",
    relation: "Conecta la batería y las antenas internas. Más abajo podés explorar el frente, el dorso y la perspectiva de la placa.",
    motion: [0.25, 0.9], anchor: [806, 752], side: "left",
  },
  antenna: {
    name: "Antenas internas",
    detail: "Un parche cerámico GNSS inclinado a 45° recibe la señal satelital. Una antena LoRa independiente se aloja en la pared lateral.",
    relation: "Ambas se conectan a la PCB por microcoaxial; ninguna sobresale de la carcasa.",
    motion: [0.36, 0.94], anchor: [1210, 984], side: "right",
  },
  battery: {
    name: "Batería",
    detail: "Una celda de ion-litio 18650 alimenta el nodo.",
    relation: "La celda se aloja en una bahía de la base y se conecta a la etapa de regulación de la placa.",
    motion: [0.42, 0.95], anchor: [837, 1070], side: "left",
  },
  "bottom-enclosure": {
    name: "Base de la carcasa",
    detail: "Integra la bahía para la batería, la cuna GNSS a 45° y las aletas por las que pasa la linga.",
    relation: "Ordena las piezas internas y se acopla a la tapa mediante los tornillos y la junta.",
    motion: [0.3, 0.96], anchor: [1263, 1376], side: "right",
  },
  strap: {
    name: "Linga ganadera",
    detail: "Correa de 50 mm que pasa por las ranuras laterales de la base.",
    relation: "Es la unión mecánica entre el módulo electrónico y el collar del animal.",
    motion: [0.44, 1], anchor: [850, 1480], side: "left",
  },
};

export const hardwareParts = (Object.keys(images.parts) as PartId[])
  .sort((a, b) => images.parts[a].z - images.parts[b].z)
  .map((id) => ({ id, ...images.parts[id], ...partCopy[id] }));

export const hardwareChapters = [
  { start: 0, title: "Dispositivo ensamblado", copy: "Todo comienza con un dispositivo diseñado para acompañar al animal." },
  { start: 0.15, title: "Apertura", copy: "La tapa se eleva y deja a la vista la junta que rodea el alojamiento." },
  { start: 0.4, title: "Despiece", copy: "La placa, las antenas y la batería se separan de la base sin perder su orientación." },
  { start: 0.84, title: "Explorá las piezas", copy: "Seleccioná un indicador o una pieza de la lista para conocer su función." },
] as const;

type PcbViewId = keyof typeof images.pcb;
type PcbHotspot = {
  id: string;
  name: string;
  detail: string;
  x: number;
  y: number;
};

// Anclas normalizadas sobre las vistas públicas de PCB.
const pcbHotspots: Record<PcbViewId, PcbHotspot[]> = {
  front: [
    { id: "mcu", name: "Procesamiento y radio", detail: "Coordina la lógica del collar y la comunicación LoRaWAN con el gateway.", x: 0.167, y: 0.427 },
    { id: "gnss", name: "Receptor GNSS", detail: "Obtiene la posición satelital cuando el firmware solicita una nueva ubicación.", x: 0.81, y: 0.42 },
    { id: "accel", name: "Acelerómetro", detail: "Detecta movimiento y ayuda a decidir cuándo hace falta adquirir una nueva posición.", x: 0.44, y: 0.43 },
    { id: "rf", name: "Conexión de antena GNSS", detail: "Conector para la antena GNSS alojada dentro de la carcasa.", x: 0.94, y: 0.41 },
    { id: "buck", name: "Regulación de 3,3 V", detail: "Adapta la energía de la batería para alimentar la electrónica del collar.", x: 0.73, y: 0.85 },
    { id: "power", name: "Interruptor de carga GNSS", detail: "Permite desconectar la alimentación del receptor cuando no se necesita una posición.", x: 0.88, y: 0.84 },
    { id: "cell", name: "Entrada de batería", detail: "Conecta la celda con las etapas de protección y alimentación de la placa.", x: 0.17, y: 0.86 },
    { id: "programming", name: "Interfaz de programación", detail: "Conexión de servicio para programar la placa durante el desarrollo.", x: 0.42, y: 0.10 },
    { id: "diagnostic", name: "Interfaz de diagnóstico", detail: "Conexión para diagnóstico y pruebas de banco.", x: 0.66, y: 0.10 },
  ],
  back: [
    { id: "back-diagnostic", name: "Puntos de diagnóstico", detail: "Puntos de acceso para comprobar señales durante las pruebas de banco.", x: 0.92, y: 0.49 },
    { id: "back-programming", name: "Conexiones de programación", detail: "Pads de servicio para programar y revisar la placa durante el desarrollo.", x: 0.53, y: 0.10 },
    { id: "back-tests", name: "Pistas y conexiones", detail: "El trazado conecta las distintas etapas funcionales de la placa.", x: 0.71, y: 0.76 },
    { id: "back-revision", name: "Identidad Manea", detail: "La marca Manea identifica la placa propia diseñada para el collar Pirka v1.0.", x: 0.43, y: 0.28 },
  ],
  perspective: [],
};

const pcbNames = { front: "Frente", back: "Dorso", perspective: "Perspectiva" };

export const pcbViews = (Object.keys(pcbNames) as PcbViewId[]).map((id) => {
  const bounds = images.pcb[id];
  return {
    id,
    ...bounds,
    name: pcbNames[id],
    hotspots: pcbHotspots[id].map((spot) => ({
      ...spot,
      x: spot.x * 100,
      y: spot.y * 100,
    })),
  };
});
