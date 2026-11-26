# Arquitectura del Sistema - Transportes Itineris SpA

Este documento describe las directrices de arquitectura, principios de ingeniería y estándares de código adoptados en el proyecto, en conformidad con el estándar de desarrollo de **EstratosTech (Bitácora & IPAM)**.

---

## 1. Principios de Diseño de Software

1. **Single Source of Truth (SSOT):**
   - Todos los datos comerciales, identificatorios (RUT 77.804.471-4, razón social, dirección en La Cisterna), teléfonos, flota y tarifas residen exclusivamente en `src/data/companyData.ts`.
   - Ningún componente de la interfaz debe tener datos duros (hardcoded) duplicados.

2. **Cero Dependencia de Backend Dinámico (JAMstack / Pure Static SPA):**
   - No se requiere servidor Node.js ni base de datos en ejecución.
   - El cotizador interactivo procesa los datos en el cliente (`client-side`) y despacha la consulta formateada directamente a la API de WhatsApp (`wa.me`), reduciendo la fricción a cero y eliminando costos de servidor backend.

3. **Performance First & Mobile Optimization:**
   - La mayoría de los usuarios y supervisores de faena cotizan desde celulares en ruta. Por ello, la prioridad de maquetación es `mobile-first`.
   - Se utiliza Tailwind CSS purgado para un bundle CSS minúsculo (< 15 KB gzipped).
   - Imágenes con lazy-loading y formatos modernos.

4. **Accesibilidad y Semántica Web:**
   - Estructura semántica HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<aside>`).
   - Contraste de color certificado WCAG AA (texto blanco/ámbar sobre fondos carbón `slate-950`/`slate-900`).

---

## 2. Flujo de Datos del Cotizador a WhatsApp

```mermaid
sequenceDiagram
    autonumber
    actor Cliente as Usuario / Cliente
    participant Form as QuoteForm (React)
    participant Util as whatsapp.ts
    participant WA as WhatsApp Business API

    Cliente->>Form: Selecciona tipo de carga (ej. Estructuras Metálicas)
    Cliente->>Form: Ingresa Origen, Destino y Peso estimado
    Cliente->>Form: Presiona "Enviar Cotización a WhatsApp"
    Form->>Util: generateWhatsAppLink(formData)
    Util->>Util: Codifica mensaje en español chileno (URI Component)
    Util-->>Form: Retorna URL segura wa.me/569...?text=...
    Form->>WA: window.open(url, '_blank')
    WA-->>Cliente: Abre app de WhatsApp con chat listo para enviar
```

---

## 3. Guía de Estilos y Tokens de Diseño

| Token | Valor Hex | Uso Principal |
| :--- | :--- | :--- |
| `industrial-950` | `#070A11` | Fondo general de la página |
| `industrial-900` | `#0B0F19` | Fondo de secciones secundarias y navbar |
| `industrial-800` | `#1E293B` | Superficie de tarjetas y contenedores |
| `amber-accent` | `#F59E0B` | Badges, iconos destacados y acentos visuales |
| `cargo-orange` | `#EA580C` | Degradados de titulares y botones secundarios |
| `whatsapp-green` | `#25D366` | Botón principal de cotización y botón flotante |

---

## 4. Pruebas y Validación de Calidad

- **Typecheck:** Validación estricta con `tsc --noEmit`.
- **Linting:** Buenas prácticas de React y TypeScript sin variables huérfanas ni `any` innecesarios.
- **Build de producción:** `npm run build` ejecutado y probado localmente antes de enviar a GitHub.
