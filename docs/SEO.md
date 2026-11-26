# Estrategia SEO Local para Chile - Transportes Itineris SpA

Este documento resume la configuración de posicionamiento en motores de búsqueda (SEO) diseñada para captar clientes orgánicos en Santiago y regiones de Chile que busquen servicios de flete y transporte de carga pesada.

---

## 1. Palabras Clave Principales (Chile)

### Intención de Búsqueda Transaccional / Cotización
- `transporte de estructuras metalicas santiago`
- `transporte estructuras metalicas chile`
- `fletes de carga pesada santiago`
- `transporte de contenedores santiago`
- `traslado contenedores 20 pies chile`
- `camion con rampla santiago`
- `camion internacional 9200 fletes`
- `fletes la cisterna santiago`
- `fletes a regiones carga pesada`

### Intención Geográfica / Local
- `fletes industriales zona sur santiago`
- `transporte de carga americo vespucio ruta 5`
- `fletes para maestranzas y obras santiago`

---

## 2. Meta Etiquetas Implementadas en `index.html`

```html
<title>Transportes Itineris SpA | Fletes y Carga Pesada en Chile</title>
<meta name="description" content="Transporte de estructuras metálicas, contenedores y carga general en Santiago y todo Chile. Base en La Cisterna. Camión International 9200. Cotiza rápido por WhatsApp." />
<meta name="keywords" content="transporte de carga chile, fletes santiago, transporte estructuras metalicas, fletes la cisterna, transporte contenedores chile, camion international 9200, transportes itineris" />
<meta name="author" content="Transportes Itineris SpA" />
<meta name="robots" content="index, follow" />
```

---

## 3. Schema.org Microdatos (Estructurados para Google)

Para máxima visibilidad en Google Maps y resultados locales enriquecidos, se incluye el JSON-LD en `index.html`:

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Transportes Itineris SpA",
  "image": "https://www.transportesitineris.cl/hero-dark.jpg",
  "telephone": "+56 9 [COMPLETAR]",
  "email": "contacto@transportesitineris.cl",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Perú 0926",
    "addressLocality": "La Cisterna",
    "addressRegion": "Región Metropolitana",
    "addressCountry": "CL"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -33.5286,
    "longitude": -70.6657
  },
  "url": "https://www.transportesitineris.cl",
  "priceRange": "$$",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "19:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "08:30",
      "closes": "14:00"
    }
  ]
}
```

---

## 4. Recomendación de Perfil de Google Empresa (Google Business Profile)

Para dominar las búsquedas en la zona sur de Santiago (La Cisterna, San Miguel, San Bernardo, El Bosque):
1. Crear el perfil en [google.com/business](https://google.com/business) con el nombre exacto: **Transportes Itineris SpA**.
2. Categoría principal: **Servicio de transporte de carga por carretera**.
3. Dirección: **Perú 0926, La Cisterna**.
4. Subir fotos reales del camión International 9200 en faenas de carga de vigas y contenedores.
5. Vincular el sitio web: `https://www.transportesitineris.cl`.
