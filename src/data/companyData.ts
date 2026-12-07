import { CompanyInfo, ServiceItem, ClientCase } from '../types';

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
    image: "/truck-steel-maestranza.jpg"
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
    image: "/truck-container-highway.jpg"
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
    image: "/real-truck-bins-campo.jpg"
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
    image: "/real-truck-ferroviario-grua.jpg"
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
