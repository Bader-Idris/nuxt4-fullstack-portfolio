# ⚙️ Configuración

**🌐 Idioma:** [English](Configuration) · [العربية](Configuration-ar) · **Español**

Esta página describe los archivos de entorno y las variables principales.

---

## 📁 Archivos de entorno

| Archivo | Uso |
| --- | --- |
| `.env` | Aplicación web principal |
| `.env.electron` | App de escritorio Electron |
| `.env.capacitor` | App móvil Capacitor |
| `.env.production` | Docker en producción con SSL |

Empieza desde los archivos de ejemplo:

```bash
cp .env.example .env
cp .env.electron.example .env.electron
cp .env.capacitor.example .env.capacitor
```

> [!CAUTION]
> No subas secretos reales a Git. Mantén los archivos `.env` fuera de Git.

---

## 🔑 Variables principales

### Aplicación

| Variable | Descripción |
| --- | --- |
| `DOMAIN_NAME` | URL pública del sitio, por ejemplo `https://baderidris.com` |
| `NUXT_SITE_URL` | URL usada por SEO y el sitemap |
| `NUXT_SITE_NAME` | Nombre del sitio |
| `SOCKET_URL` | URL WebSocket de Socket.IO |
| `SESSION_SECRET` | Secreto para firmar sesiones |
| `JWT_SECRET` | Secreto para firmar tokens JWT |
| `NUXT_APP_SECRET` | Secreto para firmar las URLs de las imágenes OG (al menos 32 caracteres). Genérelo con `npx nuxt-og-image generate-secret` |

### Bases de datos y caché

| Variable | Descripción |
| --- | --- |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | Conexión a PostgreSQL |
| `MONGO_INITDB_ROOT_USERNAME`, `MONGO_INITDB_ROOT_PASSWORD` | Cuenta raíz de MongoDB |
| `REDIS_URL` | URL de conexión a Redis |

### Correo y notificaciones

| Variable | Descripción |
| --- | --- |
| `MAIL_HOST`, `MAIL_USER`, `MAIL_PASS`, `MAIL_FROM` | Cuenta SMTP para correo saliente |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` | Claves de notificaciones push web. Créalas con `pnpm vapid-generate` |
| `SENDGRID_API_KEY` | Clave de SendGrid para correo transaccional (opcional) |

### Inicio de sesión

| Variable | Descripción |
| --- | --- |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Inicio de sesión con Google |
| `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET` | Inicio de sesión con Facebook |

### Analítica (opcional)

| Variable | Descripción |
| --- | --- |
| `GOOGLE_TAG_MANAGER_ID` | Google Tag Manager |
| `GOOGLE_ANALYTICS_MEASUREMENT_ID` | Google Analytics |
| `CLARITY_ID` | Microsoft Clarity |

### Notificación de actualización de la app

| Variable | Valor predeterminado | Descripción |
| --- | --- | --- |
| `GITHUB_RELEASE_REPO` | `Bader-Idris/nuxt4-fullstack-portfolio` | Repositorio de GitHub (`owner/repo`) que las apps de escritorio y móvil consultan para nuevas versiones |

> [!NOTE]
> Define `GITHUB_RELEASE_REPO` en `.env.electron`, `.env.capacitor` o `.env` **antes de compilar**. Consulta [Escritorio y móvil](Desktop-and-Mobile-es#-notificación-de-actualización-de-la-app).

---

## 🛠️ Indicadores de plataforma

Nuxt lee estos indicadores al compilar:

| Variable | Efecto |
| --- | --- |
| `IS_ELECTRON=true` | Compila la app de escritorio Electron |
| `IS_CAPACITOR=true` | Compila la app móvil Capacitor |
| `IS_ELECTROBUN=true` | Compila con Electrobun |
| `NUXT_SSR=false` | Desactiva el renderizado en el servidor |
| `NUXT_GZIP=false` | Desactiva la compresión gzip y brotli de los archivos |

Los scripts de compilación en `package.json` definen estos indicadores por ti. No necesitas definirlos a mano.

---

## 🗄️ Usuario administrador

Para convertir a un usuario en administrador, actualiza el rol en MongoDB:

```js
db.users.updateOne(
  { "email": "contact@baderidris.com" },
  { $set: { "role": "admin" } }
)
```

---

## 📚 Más documentación

- [Configuración del servidor de correo](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/README.md)
- [Copias de seguridad](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/BACKUPS.md)
- [Seguridad](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/SECURITY_HARDENING.md)
- [Configuración de Capacitor](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/capacitorjs/setup.md)
