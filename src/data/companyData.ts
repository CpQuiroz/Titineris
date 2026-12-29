import { CompanyInfo, ServiceItem, ClientCase, FaqItem } from '../types';

export const BROCHURE_URL = "/Brochure_Transportes_Itineris.pdf";

export const COMPANY_DATA: CompanyInfo = {
  legalName: "Transportes Itineris SpA",
  commercialName: "Transportes Itineris",
  rut: "77.804.471-4",
  operationsBase: {
    sector: "Catemito",
    commune: "San Bernardo",
    region: "Región Metropolitana",
    highlight: "Acceso directo a Ruta 5 Sur",
  },
  address: {
    street: "Perú 0926",
    commune: "La Cisterna",
    city: "Santiago",
    region: "Región Metropolitana",
    country: "Chile",
  },
  contact: {
    phoneDisplay: "+56 9 9141 5495",
    phoneRaw: "56991415495",
    whatsappDisplay: "+56 9 9141 5495",
    whatsappNumber: "56991415495",
    email: "contacto@transportesitineris.cl",
  },
  schedule: {
    weekdays: "Lunes a viernes: 08:00 a 19:00 hrs",
    saturday: "Sábados: 08:30 a 14:00 hrs",
    emergency24: true,
  },
  social: {
    instagram: "https://instagram.com/transportesitineris",
    facebook: "https://facebook.com/transportesitineris",
  },
  fleet: {
    brand: "International",
    model: "9200i Heavy-Duty",
    year: 0,
    engine: "Cummins Heavy-Duty",
    capacityTon: "Hasta 28 ton por unidad",
    trailerType: "Ramplas planas multipropósito con piñas twist-lock y cadenas de tracción",
    status: "Flota operativa con revisiones técnicas y seguros vigentes",
    features: [
      "Plataformas reforzadas aptas para vigas y estructuras largas de maestranza",
      "Seguros de carga vigentes para faenas industriales y mineras",
      "Cinturones de amarre certificados y cadenas Grado 70",
      "Conductores profesionales con licencia A5 y exámenes de altura al día",
      "Capacidad operativa para despachos programados y viajes a regiones"
    ]
  }
};

export const SERVICES: ServiceItem[] = [
  {
    id: "estructuras-metalicas",
    title: "Estructuras metálicas y vigas",
    shortDesc: "Traslado de vigas, celosías, perfiles, galpones desarmados y piezas de maestranza con coordinación directa de grúa en origen y faena.",
    fullDesc: "Servicio especializado para talleres metalúrgicos, constructoras y maestranzas. Contamos con amarras certificadas y soporte para perfiles sobredimensionados dentro de norma.",
    features: [
      "Amarre técnico con cadenas Grado 70 y fajas de alta resistencia",
      "Coordinación directa con la grúa de carga y descarga",
      "Puntualidad crítica para no detener cuadrillas de montaje"
    ],
    tag: "Cadenas Grado 70",
    iconName: "HardHat",
    image: "/real-truck-carretes-cable.webp"
  },
  {
    id: "contenedores",
    title: "Transporte de contenedores",
    shortDesc: "Movilización de contenedores marítimos secos, bodegas y módulos habitacionales desde puertos, terminales o bodegas hacia destino.",
    fullDesc: "Traslados eficientes de módulos habitacionales, bodegas marítimas y contenedores de carga seca. Fijación mediante piñas twist-lock reglamentarias.",
    features: [
      "Fijación twist-lock reglamentaria de alta seguridad",
      "Retiro y entrega coordinada en bodegas y parques logísticos",
      "Disponibilidad para viajes programados e interurbanos"
    ],
    tag: "Piñas twist-lock",
    iconName: "Container",
    image: "/real-truck-anden-izq.webp"
  },
  {
    id: "cargas-generales",
    title: "Cargas generales y agroindustria",
    shortDesc: "Pallets, bins agroindustriales, madera, maquinaria liviana e insumos de construcción con retiro directo en campo o bodega.",
    fullDesc: "Transporte directo punto a punto sin transbordos innecesarios. Su carga viaja protegida y con contacto directo en todo momento con nuestra coordinación operativa.",
    features: [
      "Trato directo sin intermediarios ni pérdidas de tiempo",
      "Encarpado impermeable y protección de esquinas",
      "Facturación inmediata con RUT empresa (77.804.471-4)"
    ],
    tag: "Sin transbordo",
    iconName: "Truck",
    image: "/real-truck-fardos-campo.webp"
  },
  {
    id: "logistica-faena",
    title: "Logística industrial y faenas",
    shortDesc: "Despachos programados o urgentes a parques industriales, obras viales y centros de distribución con reporte continuo en ruta.",
    fullDesc: "Operaciones continuas con soporte logístico punto a punto, documentación de carga al día y respuesta comercial ágil.",
    features: [
      "Salidas directas desde Catemito, San Bernardo hacia Ruta 5 Sur",
      "Seguro de carga para faenas industriales y mineras",
      "Reporte de posición y hora estimada de llegada en ruta"
    ],
    tag: "Seguro vigente",
    iconName: "Truck",
    image: "/real-truck-ferroviario-grua.webp"
  }
];

export const CLIENTS: ClientCase[] = [
  {
    id: "maestranza-cachapoal",
    name: "Maestranza Cachapoal",
    rubro: "Fabricación y montaje de estructuras metálicas",
    location: "Rancagua, Región de O’Higgins y Santiago",
    description: "Transporte recurrente de vigas estructurales de gran envergadura, perfiles pesados y celosías soldadas desde talleres de maestranza hacia faenas de montaje industrial y construcción.",
    testimonial: "La coordinación directa y el cuidado en el amarre de las estructuras nos asegura llegar a faena sin deformaciones ni retrasos con las grúas de montaje.",
    featured: true,
    tag: "Cliente recurrente"
  },
  {
    id: "empresas-construccion",
    name: "Empresas constructoras y contratistas",
    rubro: "Edificación y obras civiles",
    location: "Santiago, litoral y zona central",
    description: "Despacho de materiales de construcción pesados, perfiles de acero, moldajes y módulos habitacionales para inicio y desarrollo de obras.",
    featured: false,
    tag: "Sector construcción"
  },
  {
    id: "importadores-logisticos",
    name: "Bodegas y parques industriales",
    rubro: "Almacenamiento y distribución",
    location: "San Antonio, Valparaíso y San Bernardo",
    description: "Traslado de contenedores marítimos secos y cargas palletizadas entre puertos, centros de distribución y clientes finales.",
    featured: false,
    tag: "Logística de carga"
  }
];

export const COVERAGE_REGIONS = [
  {
    id: "rm",
    name: "Región Metropolitana",
    distance: "Base",
    highlight: "Salidas desde Catemito, San Bernardo; oficina comercial en La Cisterna",
    routeNote: "Acceso inmediato a Ruta 5 Sur y Américo Vespucio Sur"
  },
  {
    id: "valpo",
    name: "Valparaíso y litoral",
    distance: "115 km",
    highlight: "Terminales portuarios de Valparaíso y San Antonio vía Rutas 68 y 78",
    routeNote: "Retiro y traslado de contenedores de 20' y 40'"
  },
  {
    id: "ohiggins",
    name: "O’Higgins y Maule",
    distance: "85 a 255 km",
    highlight: "Rancagua, San Fernando, Curicó y Talca por corredor central",
    routeNote: "Ruta habitual para maestranzas y agroindustria"
  },
  {
    id: "norte",
    name: "Norte Chico y Grande",
    distance: "Ruta 5 N",
    highlight: "Coquimbo, La Serena, Copiapó y Antofagasta",
    routeNote: "Despachos programados para minería e infraestructura"
  },
  {
    id: "sur",
    name: "Zona Sur",
    distance: "Ruta 5 S",
    highlight: "Ñuble, Biobío, La Araucanía y Los Lagos",
    routeNote: "Cargas pesadas punto a punto sin transbordos"
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "grua-carga-descarga",
    question: "¿Incluyen servicio de grúa o carga y descarga en origen y destino?",
    answer: "Nuestro servicio corresponde al traslado en tractocamión con rampla plana reforzada. La maniobra de carguío y descarga con grúa pluma, telescópica u horquilla suele ser provista por el cliente en obra o taller, y nosotros coordinamos directamente la hora de llegada para evitar tiempos muertos de cuadrillas y equipos."
  },
  {
    id: "seguro-y-documentacion",
    question: "¿Cuentan con seguro de carga y documentación para ingreso a faenas industriales o mineras?",
    answer: "Sí. Operamos con flota propia con revisiones técnicas al día, seguro de carga vigente para faenas industriales y mineras, conductores con licencia profesional A5 y exámenes ocupacionales de altura al día. Enviamos la carpeta de documentos que exija la portería o el prevencionista antes del despacho."
  },
  {
    id: "factura-y-orden-compra",
    question: "¿Emiten factura formal y trabajan con Orden de Compra?",
    answer: "Sí. Emitimos facturación electrónica formal bajo razón social Transportes Itineris SpA (RUT 77.804.471-4) y trabajamos con Orden de Compra para empresas, constructoras, maestranzas e instituciones. Las condiciones de pago se acuerdan según volumen y frecuencia de viajes."
  },
  {
    id: "cargas-sobredimensionadas",
    question: "¿Pueden transportar vigas largas o cargas sobredimensionadas de maestranza?",
    answer: "Sí, somos especialistas en traslado de vigas, perfiles y celosías metálicas utilizando cadenas Grado 70 y fajas certificadas. Para cargas que exceden el largo o ancho reglamentario, evaluamos previamente dimensiones, ruta y requisitos de permiso o escolta según normativa de Vialidad."
  },
  {
    id: "tiempo-de-respuesta",
    question: "¿Cuál es el tiempo de respuesta para cotizar y coordinar un flete?",
    answer: "En horario laboral respondemos habitualmente en menos de 30 minutos por WhatsApp o correo. Desde nuestra base de salidas en Catemito, San Bernardo (acceso directo a Ruta 5 Sur) coordinamos tanto viajes programados como salidas urgentes sujetas a disponibilidad de flota."
  },
  {
    id: "seguimiento-ruta",
    question: "¿Cómo se realiza el seguimiento de la carga durante el viaje?",
    answer: "Mantenemos trato directo y sin intermediarios durante todo el trayecto. Enviamos reportes de salida, ubicación en ruta y hora estimada de llegada directamente al encargado de despacho o administrador de obra por WhatsApp."
  }
];
