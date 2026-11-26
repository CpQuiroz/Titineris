# Guía de Despliegue en Producción y Configuración en NIC Chile

Esta guía describe el procedimiento paso a paso para publicar la landing page de **Transportes Itineris SpA** en el dominio oficial **www.transportesitineris.cl**.

---

## 1. Opciones de Hosting Recomendadas

Recomendamos **Vercel** o **Cloudflare Pages** por las siguientes razones:
- Despliegue automático continuo con cada `git push` a la rama `main`.
- Servidores CDN perimetrales con punto de presencia directo en **Santiago de Chile** (latencia < 15ms).
- Certificados SSL/HTTPS gratuitos automáticos con renovación de por vida (Let's Encrypt).
- Nivel gratuito permanente para sitios estáticos corporativos.

---

## 2. Despliegue en Vercel (Recomendado)

### Paso 1: Subir el repositorio a GitHub
1. Crea un nuevo repositorio en tu cuenta de GitHub (ej. `transportes-itineris`).
2. Sube el código local:
   ```bash
   git remote add origin https://github.com/<tu-usuario>/transportes-itineris.git
   git branch -M main
   git push -u origin main
   ```

### Paso 2: Conectar el proyecto en Vercel
1. Entra a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub.
2. Haz clic en **"Add New..."** ➔ **"Project"**.
3. Selecciona el repositorio `transportes-itineris` y haz clic en **"Import"**.
4. Vercel detectará automáticamente que es un proyecto **Vite**.
5. Presiona **"Deploy"**. En menos de 45 segundos el sitio estará activo en una URL del tipo `transportes-itineris.vercel.app`.

---

## 3. Configuración del Dominio en NIC Chile

Para asociar tu dominio chileno `transportesitineris.cl` y `www.transportesitineris.cl`:

### Paso 3.1: Agregar el dominio en Vercel
1. En el panel de tu proyecto en Vercel, ve a **Settings** ➔ **Domains**.
2. Escribe `www.transportesitineris.cl` y presiona **Add**.
3. Vercel te sugerirá agregar también `transportesitineris.cl` con redirección automática hacia `www`. Acepta esta opción recomendada.

### Paso 3.2: Configurar los registros DNS
Dependiendo de dónde administres los DNS de tu dominio:

#### Si usas un proveedor DNS (Cloudflare, cPanel, DonWeb, etc.):
Agrega los siguientes dos registros:

| Tipo | Nombre (Host) | Valor / Destino | TTL |
| :--- | :--- | :--- | :--- |
| **CNAME** | `www` | `cname.vercel-dns.com` | Automático / 3600 |
| **A** | `@` (o raíz `transportesitineris.cl`) | `76.76.21.21` | Automático / 3600 |

#### Si administras directamente en NIC Chile:
1. Ingresa a [nic.cl](https://www.nic.cl) con tu clave o ClaveÚnica.
2. Selecciona el dominio `transportesitineris.cl`.
3. En la sección **"Servidores de nombre (DNS)"**, puedes usar los nameservers de Cloudflare (recomendado para máxima velocidad y protección) o los de tu hosting:
   - Servidor 1: `ns1.tu-dns.com`
   - Servidor 2: `ns2.tu-dns.com`
4. Una vez guardados los registros, la propagación suele tardar entre 15 minutos y 2 horas en Chile.

---

## 4. Verificación Post-Lanzamiento

Una vez propagado el dominio:
- [ ] Verificar que `https://www.transportesitineris.cl` cargue con candado verde (SSL seguro).
- [ ] Verificar que `http://transportesitineris.cl` redirija automáticamente a `https://www.transportesitineris.cl`.
- [ ] Probar el formulario de cotización desde un celular: verificar que al presionar el botón se abra WhatsApp con el mensaje estructurado.
- [ ] Probar el botón flotante de WhatsApp.
- [ ] Verificar la visualización en Google Search Console.
