# Manual de Lineamientos y Buenas Prácticas de Ingeniería
## Estándar de Desarrollo: EstratosTech (Bitácora / IPAM / Titineris)

**Versión:** 1.0  
**Fecha de Publicación:** Noviembre 2026  
**Audiencia:** Desarrolladores Frontend, Full-Stack y Nuevos Integrantes del Equipo  

---

## 1. Introducción y Filosofía de Desarrollo

El objetivo de este manual es unificar los estándares de ingeniería de software para todos los proyectos desarrollados bajo el sello de **EstratosTech**. 

Buscamos construir productos web de **alto rendimiento, mantenibles, sin dependencias superfluas y orientados a resultados de negocio**. Un nuevo desarrollador que se integra al equipo debe ser capaz de clonar cualquier repositorio de la empresa y encontrar la misma estructura, patrones de diseño y estándares de entrega.

---

## 2. Los 5 Pilares de Ingeniería

### Pilar 1: Stack Tecnológico y Arquitectura
- **Core:** **React 18** con **TypeScript** estricto impulsado por **Vite**.
- **Estilos:** **Tailwind CSS v3** con clases utilitarias limpias y configuración semántica extendida.
- **Iconografía:** `lucide-react` (iconos vectoriales ligeros de tamaño consistente).
- **Filosofía JAMstack / Pure Static SPA:**
  - Sin servidores dinámicos costosos para landing pages y sitios corporativos.
  - Compilación a assets estáticos puros desplegables en redes perimetrales (CDN Edge) como Vercel o Cloudflare Pages.
  - Objetivo de rendimiento: **95-100 en Google PageSpeed / Lighthouse**.

```text
src/
├── components/       # Componentes modulares reutilizables (Navbar, Hero, Fleet, etc.)
├── context/          # Manejo de estado transversal (ej: ThemeContext para Dark/Light mode)
├── data/             # Fuente única de verdad (companyData.ts)
├── types/            # Interfaces y tipos TypeScript estrictos
├── utils/            # Funciones puras utilitarias (generadores de WhatsApp, formateadores)
├── App.tsx           # Composición principal
├── main.tsx          # Punto de entrada
└── index.css         # Directivas Tailwind y estilos base globales
```

---

### Pilar 2: Single Source of Truth (SSOT) — Cero Datos "Hardcodeados"
Está **estrictamente prohibido** escribir datos de negocio (teléfonos, correos, RUT, nombres de clientes, especificaciones de flota, tarifas o textos comerciales) directamente dentro de las vistas (`.tsx`).

#### ❌ Lo que NO se debe hacer:
```tsx
// MAL: Datos duros dentro del componente
export const Header = () => {
  return <div>Llámanos al +56 9 9141 5495 - RUT 77.804.471-4</div>;
};
```

#### ✅ Lo que SÍ se debe hacer:
```tsx
// BIEN: Lectura desde la fuente centralizada
import { COMPANY_DATA } from '../data/companyData';

export const Header = () => {
  return <div>Llámanos al {COMPANY_DATA.contact.phoneDisplay} - RUT {COMPANY_DATA.rut}</div>;
};
```

---

### Pilar 3: Documentación como Ciudadano de Primera Clase (Docs-First)
Todo repositorio debe contar con una carpeta `/docs` completa y un `README.md` exhaustivo:
1. **`README.md`**: Comandos de clonado, instalación (`npm install`), inicio local (`npm run dev`) y build (`npm run build`).
2. **`docs/ARCHITECTURE.md`**: Explicación de la arquitectura modular, árbol de carpetas y diagramas de flujo (Mermaid).
3. **`docs/DEPLOYMENT.md`**: Guía paso a paso de CI/CD, configuración de dominios en NIC Chile y Vercel/Cloudflare.
4. **`docs/SEO.md`**: Palabras clave transaccionales y geográficas, Schema.org (JSON-LD) y OpenGraph.

---

### Pilar 4: Calidad de Código, TypeScript y Flujo de Git

1. **TypeScript Estricto:**
   - La directiva `noEmit: true` y `noUnusedLocals: true` está habilitada.
   - Prohibido el uso de `any`. Toda entidad debe estar tipada en `src/types/index.ts`.
   - Antes de cualquier commit, el comando `npm run build` debe ejecutar `tsc && vite build` y terminar con **cero errores**.

2. **Convención de Commits (Conventional Commits):**
   - `feat:` Nuevas funcionalidades visibles para el usuario.
   - `fix:` Corrección de errores o bugs.
   - `docs:` Cambios o adiciones en documentación.
   - `style:` Ajustes visuales que no alteran la lógica.
   - `refactor:` Mejoras internas de código sin cambiar comportamiento.
   - `ci:` Cambios en pipelines o despliegue.

3. **Higiene de Git:**
   - Ningún archivo temporal, binario de compilación (`dist/`), librerías (`node_modules/`) ni credenciales (`.env`) debe subirse jamás al repositorio.

---

### Pilar 5: Enfoque Comercial y UX para el Mercado Chileno
- **Copywriting:** Español chileno formal, directo y confiable. El usuario debe entender qué ofrece la empresa en los primeros 3 segundos.
- **Conversión Directa:** Integración nativa con WhatsApp Business con mensajes pre-formateados codificados en URL para que el cliente solo tenga que presionar "Enviar".
- **Soporte Dual de Tema (Light & Dark Mode):**
  - El tema por defecto debe ser claro, luminoso y legible, manteniendo la opción de alternar a modo oscuro industrial.
  - La preferencia debe persistir en `localStorage` y contar con un script inline en el `<head>` para evitar parpadeos (*FOUC*).

---

## 3. Checklist de Entrega para el Desarrollador

Antes de solicitar una revisión o hacer push a la rama `main`, el desarrollador debe verificar:

- [ ] ¿El proyecto compila sin errores ejecutando `npm run build`?
- [ ] ¿Hay algún dato duro en los componentes en lugar de `companyData.ts`?
- [ ] ¿Se probó la navegación y el cotizador tanto en escritorio como en celular?
- [ ] ¿El botón de WhatsApp abre correctamente el chat con el mensaje formateado?
- [ ] ¿El commit sigue la convención de `feat:`, `fix:`, etc.?
- [ ] ¿Se actualizó la documentación en `/docs` si hubo cambios arquitectónicos?
