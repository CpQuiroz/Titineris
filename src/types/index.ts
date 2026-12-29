export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  tag: string;
  iconName: string;
  image?: string;
}

export interface ClientCase {
  id: string;
  name: string;
  rubro: string;
  location: string;
  description: string;
  testimonial?: string;
  featured: boolean;
  tag: string;
}

export interface FleetSpec {
  model: string;
  brand: string;
  year: number;
  engine: string;
  capacityTon: string;
  trailerType: string;
  status: string;
  features: string[];
}

export interface QuoteFormData {
  name: string;
  cargoType: string;
  origin: string;
  destination: string;
  estimatedWeight: string;
  urgency: 'normal' | 'express';
  details: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CompanyInfo {
  legalName: string;
  commercialName: string;
  rut: string;
  operationsBase: {
    sector: string;
    commune: string;
    region: string;
    highlight: string;
  };
  address: {
    street: string;
    commune: string;
    city: string;
    region: string;
    country: string;
  };
  contact: {
    phoneDisplay: string;
    phoneRaw: string;
    whatsappDisplay: string;
    whatsappNumber: string;
    email: string;
  };
  schedule: {
    weekdays: string;
    saturday: string;
    emergency24: boolean;
  };
  social: {
    instagram: string;
    facebook: string;
  };
  fleet: FleetSpec;
}
