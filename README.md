# Transportes Itineris SpA - Landing Page Oficial

Sitio web y landing page de presentación comercial y captación de clientes para **Transportes Itineris SpA**, empresa chilena de transporte de carga pesada por carretera.

- **URL de Producción:** [https://www.transportesitineris.cl](https://www.transportesitineris.cl)
- **Razón Social:** Transportes Itineris SpA
- **RUT:** 77.804.471-4
- **Dirección Operativa:** Perú 0926, La Cisterna, Santiago, Chile
- **Diseño:** *Industrial Heavy-Duty & Dark Mode* (Grafito industrial `#0B0F19`, acentos ámbar vial `#F59E0B` y verde WhatsApp `#25D366`).

---

## 🚀 Características Principales

1. **Enfoque 100% en Conversión Directa:**
   - Cotizador interactivo que pre-llena mensajes estructurados de WhatsApp Business.
   - Botón flotante accesible en todo momento en dispositivos móviles.
   - Llamados directos a faena para transportistas, constructoras y particulares.
2. **Arquitectura Limpia & Modular (Estándar EstratosTech / Bitácora):**
   - Construido con **React 18 + TypeScript + Vite + Tailwind CSS**.
   - Datos de la empresa 100% desacoplados y centralizados en `src/data/companyData.ts`.
   - Cero dependencias pesadas, compilación estática pura y puntaje 100/100 en Lighthouse.
3. **Optimización SEO Local para Chile:**
   - Meta etiquetas OpenGraph y Twitter Cards configuradas.
   - Microdatos Schema.org (`LocalBusiness`, `Organization`) para Google Search.
   - Sitemap XML y robots.txt listos para indexación en Chile.

---

## 🛠️ Desarrollo Local

### Requisitos Previos
- Node.js 18+ o 20+
- npm 9+ o pnpm

### Pasos de Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/transportes-itineris.git
cd transportes-itineris

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo local
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

### Compilación para Producción

```bash
npm run build
```

Genera los archivos estáticos listos para producción en la carpeta `/dist`.

---

## 📁 Estructura del Proyecto

```text
Titineris/
├── docs/                     # Documentación de ingeniería y operaciones
│   ├── ARCHITECTURE.md       # Decisiones técnicas y estándares de código
│   ├── DEPLOYMENT.md         # Guía de despliegue en Vercel/Cloudflare y DNS NIC Chile
│   └── SEO.md                # Palabras clave y optimización para Chile
├── public/
│   ├── hero-dark.jpg         # Imagen optimizada del camión en ruta
│   ├── logo-itineris.svg     # Isotipo vectorial de la marca
│   ├── robots.txt            # Reglas para motores de búsqueda
│   └── sitemap.xml           # Mapa del sitio para indexación
├── src/
│   ├── components/           # Componentes UI desacoplados
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── TrustBar.tsx
│   │   ├── Services.tsx
│   │   ├── Fleet.tsx
│   │   ├── Coverage.tsx
│   │   ├── QuoteForm.tsx
│   │   ├── FloatingWhatsApp.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── companyData.ts    # Configuración de datos, teléfono, flota y RUT
│   ├── types/
│   │   └── index.ts          # Definiciones de tipos TypeScript
│   ├── utils/
│   │   └── whatsapp.ts       # Generación de links y formateadores
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 📝 Actualización de Datos de la Empresa

Para actualizar el teléfono real, WhatsApp, correo o datos de la flota, solo edita el archivo:
👉 `src/data/companyData.ts`

Todos los componentes de la página se actualizan automáticamente.

---

## 🌐 Despliegue en Dominio Propio

Consulta la guía detallada en [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) para conectar el repositorio a **Vercel** o **Cloudflare Pages** y delegar los registros DNS de `www.transportesitineris.cl` en **NIC Chile**.
