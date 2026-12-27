import { CompanyInfo, ServiceItem, ClientCase, FaqItem } from '../types';

export const BROCHURE_URL = "/Brochure_Transportes_Itineris.pdf";

export const COMPANY_DATA: CompanyInfo = {
  legalName: "Transportes Itineris SpA",
  commercialName: "Transportes Itineris",
  rut: "77.804.471-4",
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
    weekdays: "Lunes a Viernes: 08:00 a 19:00 hrs",
    saturday: "Sábados: 08:30 a 14:00 hrs",
    emergency24: true,
  },
  social: {
    instagram: "https://instagram.com/transportesitineris",
    facebook: "https://facebook.com/transportesitineris",
  },
  fleet: {
    brand: "Flota Heavy-Duty",
    model: "Tractocamiones & Ramplas",
    year: 0,
    engine: "Motores Cummins Heavy-Duty / Alta Potencia",
    capacityTon: "Hasta 28 Toneladas por unidad",
    trailerType: "Ramplas planas y plataformas multipropósito con piñas portacontenedor y cadenas de tracción",
    status: "Flota 100% operativa con revisiones técnicas y seguros vigentes",
    features: [
      "Plataformas reforzadas aptas para vigas y estructuras largas de maestranza",
      "Seguros de carga para faenas industriales y mineras",
      "Cinturones de amarre certificados y cadenas Grado 70",
      "Conductores profesionales con licencia A5 y exámenes de altura al día",
      "Capacidad operativa para despachos simultáneos y viajes programados"
    ]
  }
};

export const SERVICES: ServiceItem[] = [
  {
    id: "estructuras-metalicas",
    title: "Estructuras Metálicas & Vigas",
    shortDesc: "Traslado seguro de vigas, celosías, perfiles, galpones desarmados y piezas de maestranza a faena.",
    fullDesc: "Servicio especializado para talleres metalúrgicos, constructoras y maestranzas. Contamos con amarras certificadas y soporte para perfiles sobredimensionados dentro de norma.",
    features: [
      "Amarre técnico con cadenas grado 70 y fajas de alta resistencia",
      "Coordinación directa con la grúa de carga y descarga",
      "Puntualidad crítica para no detener cuadrillas de montaje"
    ],
    tag: "Especialidad Maestranzas",
    iconName: "HardHat",
    image: "/truck-steel-maestranza.webp"
  },
  {
    id: "contenedores",
    title: "Transporte de Contenedores",
    shortDesc: "Movilización de contenedores de 20 y 40 pies desde terminales, bodegas o puertos hacia su destino.",
    fullDesc: "Traslados eficientes de módulos habitacionales, bodegas marítimas y contenedores de carga seca. Fijación mediante piñas twist-lock reglamentarias.",
    features: [
      "Fijación twist-lock reglamentaria de alta seguridad",
      "Retiro y entrega coordinada en bodegas y parques logísticos",
      "Disponibilidad para viajes programados e interurbanos"
    ],
    tag: "Logística Segura",
    iconName: "Container",
    image: "/truck-container-highway.webp"
  },
  {
    id: "cargas-generales",
    title: "Cargas Generales & Fletes",
    shortDesc: "Pallets, bins agroindustriales, insumos de construcción, maquinaria liviana, madera y bultos comerciales en volumen.",
    fullDesc: "Transporte directo punto a punto sin transbordos innecesarios. Su carga viaja protegida y con contacto directo en todo momento con el transportista.",
    features: [
      "Trato directo sin intermediarios ni pérdidas de tiempo",
      "Encarpado impermeable y protección de esquinas",
      "Facturación inmediata con RUT empresa (77.804.471-4)"
    ],
    tag: "Carga Directa",
    iconName: "Truck",
    image: "/real-truck-bins-campo.webp"
  },
  {
    id: "logistica-faena",
    title: "Logística Industrial & Faenas",
    shortDesc: "Despacho programado a parques industriales, obras viales y centros de distribución en todo Chile.",
    fullDesc: "Operaciones continuas con soporte logístico punto a punto, documentación de carga al día y respuesta comercial ágil.",
    features: [
      "Acceso directo a autopistas desde base en La Cisterna",
      "Seguro de carga para faenas industriales y mineras",
      "Reporte de posición y hora estimada de llegada en ruta"
    ],
    tag: "Cobertura Nacional",
    iconName: "Truck",
    image: "/real-truck-ferroviario-grua.webp"
  }
];

export const CLIENTS: ClientCase[] = [
  {
    id: "maestranza-cachapoal",
    name: "Maestranza Cachapoal",
    rubro: "Fabricación y Montaje de Estructuras Metálicas",
    location: "Rancagua / Región de O'Higgins y Santiago",
    description: "Transporte recurrente de vigas estructurales de gran envergadura, perfiles pesados y celosías soldadas desde talleres de maestranza hacia faenas de montaje industrial y construcción.",
    testimonial: "La coordinación directa y el cuidado en el amarre de las estructuras nos asegura llegar a faena sin deformaciones ni retrasos con las grúas de montaje.",
    featured: true,
    tag: "Cliente Principal • Maestranza"
  },
  {
    id: "empresas-construccion",
    name: "Empresas Constructoras & Contratistas",
    rubro: "Edificación y Obras Civiles",
    location: "Santiago, Litoral y Zona Central",
    description: "Despacho de materiales de construcción pesados, perfiles de acero, moldajes y módulos habitacionales para inicio y desarrollo de obras.",
    featured: false,
    tag: "Sector Construcción"
  },
  {
    id: "importadores-logisticos",
    name: "Bodegas & Parques Industriales",
    rubro: "Almacenamiento y Distribución",
    location: "San Antonio / Valparaíso / San Bernardo",
    description: "Traslado de contenedores marítimos secos y cargas palletizadas entre puertos, centros de distribución y clientes finales.",
    featured: false,
    tag: "Logística de Carga"
  }
];

export const COVERAGE_REGIONS = [
  { name: "Región Metropolitana", highlight: "Base central en La Cisterna (Ruta 5 / Vespucio Sur)" },
  { name: "Valparaíso & Litoral", highlight: "Conexión directa vía Ruta 68 y 78" },
  { name: "O'Higgins & El Maule", highlight: "Rancagua, San Fernando, Curicó y Talca" },
  { name: "Norte Chico & Grande", highlight: "Coquimbo, La Serena, Copiapó y Antofagasta" },
  { name: "Zona Sur", highlight: "Biobío, Ñuble, La Araucanía y Los Lagos" },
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
    answer: "En horario laboral respondemos habitualmente en menos de 30 minutos por WhatsApp o correo. Desde nuestra base en La Cisterna (con acceso directo a Ruta 5 y Vespucio Sur) coordinamos tanto viajes programados como salidas urgentes sujetas a disponibilidad de flota."
  },
  {
    id: "seguimiento-ruta",
    question: "¿Cómo se realiza el seguimiento de la carga durante el viaje?",
    answer: "Mantenemos trato directo y sin intermediarios durante todo el trayecto. Enviamos reportes de salida, ubicación en ruta y hora estimada de llegada directamente al encargado de despacho o administrador de obra por WhatsApp."
  }
];
