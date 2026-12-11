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
    detail: "La PCB Manea-Pirka Node v2.0 integra procesamiento, radio, posicionamiento, detección de movimiento y alimentación.",
    relation: "Conecta la batería y las dos antenas internas. Más abajo podés explorar ambas caras de la placa.",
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

// Anclas comprobadas contra los renders anotados. Coordenadas del lienzo original.
const pcbHotspots: Record<PcbViewId, PcbHotspot[]> = {
  front: [
    { id: "mcu", name: "Procesamiento y radio", detail: "El módulo RAK3172 integra el STM32WLE5 y el transceptor LoRaWAN. Ejecuta la lógica del nodo y transmite sus reportes.", x: 0.2823, y: 0.4594 },
    { id: "gnss", name: "Receptor GNSS", detail: "El Quectel L76K obtiene las coordenadas satelitales y se alimenta bajo demanda.", x: 0.626, y: 0.4375 },
    { id: "accel", name: "Acelerómetro", detail: "El LIS3DH de tres ejes detecta movimiento. Esa información permite decidir si hace falta encender el GNSS.", x: 0.4676, y: 0.4659 },
    { id: "rf", name: "Conexión de antena GNSS", detail: "El conector coaxial comunica el receptor con el parche cerámico alojado en la carcasa.", x: 1531 / 1920, y: 906 / 1920 },
    { id: "buck", name: "Regulación de alimentación", detail: "El convertidor TPS62840 regula la energía de la celda a 3,3 V para alimentar la electrónica.", x: 0.5721, y: 0.6734 },
    { id: "power", name: "Alimentación del GNSS", detail: "El interruptor de carga TPS22917 desconecta el receptor cuando no se necesita una posición.", x: 0.6993, y: 0.6254 },
    { id: "cell", name: "Entrada de batería", detail: "Conecta la celda 18650 con la etapa de protección y alimentación de la placa.", x: 0.2844, y: 0.6781 },
    { id: "programming", name: "Interfaz de programación", detail: "Interfaz interna para programar la placa durante el desarrollo y las pruebas de banco.", x: 0.4531, y: 0.3134 },
    { id: "diagnostic", name: "Interfaz de diagnóstico", detail: "Interfaz interna destinada al diagnóstico durante las pruebas de laboratorio.", x: 0.599, y: 0.3134 },
  ],
  back: [
    { id: "back-diagnostic", name: "Diagnóstico de banco", detail: "La cara posterior muestra el reverso del conector interno de diagnóstico.", x: 0.401, y: 0.3134 },
    { id: "back-programming", name: "Programación de banco", detail: "En el dorso se distinguen las soldaduras del conector de programación.", x: 0.5469, y: 0.3134 },
    { id: "back-tests", name: "Puntos de prueba", detail: "La matriz de puntos facilita la verificación de la placa en laboratorio.", x: 0.6562, y: 0.4599 },
    { id: "back-revision", name: "Identificación de la placa", detail: "La serigrafía identifica la revisión Manea-Pirka Node v2.0, con PCB de cuatro capas.", x: 0.3177, y: 0.5365 },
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
      x: (spot.x * 1920 - bounds.x) / bounds.width * 100,
      y: (spot.y * 1920 - bounds.y) / bounds.height * 100,
    })),
  };
});

export const designDecisions = [
  { name: "Procesamiento integrado", copy: "El microcontrolador y la radio comparten módulo. El nodo puede coordinar sensores, adquisición de posición y envío de reportes desde la misma placa." },
  { name: "Posicionamiento a demanda", copy: "El receptor GNSS se enciende cuando se necesita una posición. La búsqueda puede terminar cuando la geometría de los satélites cumple el criterio configurado (HDOP)." },
  { name: "Conectividad rural", copy: "El collar usa LoRaWAN para llegar a un gateway sin depender de señal celular propia. La cobertura y la entrega de paquetes se siguen validando en campo." },
  { name: "Gestión energética", copy: "La regulación de bajo consumo, el reposo STOP2 y el corte de alimentación del GNSS reducen el tiempo que la electrónica permanece activa. Esto no equivale a una autonomía medida." },
  { name: "Detección de movimiento", copy: "El acelerómetro de tres ejes aporta contexto al seguimiento. Si no detecta movimiento, el firmware puede omitir una adquisición GNSS." },
  { name: "Integración mecánica", copy: "La carcasa reúne la batería, la placa y dos antenas internas. La cuna inclinada del GNSS y las guías de la linga forman parte de la geometría de la base." },
];

export const technicalSpecs = [
  ["Procesamiento", "RAK3172 con STM32WLE5CCU6 · ARM Cortex-M4, 48 MHz"],
  ["Comunicación", "LoRaWAN AU915 · antena interna dedicada"],
  ["Posicionamiento", "Quectel L76K multiconstelación · parche cerámico de 25 × 25 × 6,5 mm a 45°"],
  ["Sensor", "ST LIS3DHTR · acelerómetro de 3 ejes"],
  ["Alimentación", "Li-ion 18650 · regulación a 3,3 V"],
  ["PCB v2.0", "65,1 × 45,1 × 1,6 mm · 4 capas · acabado ENIG · impedancia controlada de 50 Ω"],
  ["Carcasa MVP Rev 3", "117,7 × 81,8 × 33,0 mm · 154,7 mm de largo con aletas"],
  ["Cierre y montaje", "Junta perimetral Ø 2 mm · 6 tornillos M3 · linga de 50 mm"],
];
