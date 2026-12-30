# 📦 Despliegue

**🌐 Idioma:** [English](Deployment) · [العربية](Deployment-ar) · **Español**

Esta página muestra cómo ejecutar el proyecto en un servidor de producción con Docker, SSL, copias de seguridad y correo.

---

## 🐳 Opciones de despliegue

### Opción A: Imagen Docker ya compilada (recomendada)

Descarga la imagen lista desde [Docker Hub](https://hub.docker.com/r/baderidris/nuxt-portfolio) en lugar de compilar en el servidor.

> [!CAUTION]
> No compiles en un servidor con poca memoria. Para servidores con recursos limitados, lee [weak_servers.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/weak_servers.md).

### Opción B: Docker en producción con SSL

```bash
docker compose -f ./a.prod-certbot.yml up -d --build
```

### Opción C: Plantilla SSL segura (recomendada para servidores nuevos)

`compose.ssl.yaml` usa variables de entorno para todos los secretos.

```bash
cp .env.ssl.example .env.production
# Completa todos los valores en .env.production
docker compose -f compose.ssl.yaml --env-file .env.production up -d
```

| Variable | Descripción |
| --- | --- |
| `DOMAIN` | Dominio raíz, por ejemplo `baderidris.com` |
| `MAIL_HOSTNAME` | Nombre del servidor de correo, por ejemplo `mail.baderidris.com` |
| `CERTBOT_EMAIL` | Correo para avisos de Let's Encrypt |
| `MONGO_INITDB_ROOT_USERNAME`, `MONGO_INITDB_ROOT_PASSWORD` | Cuenta raíz de MongoDB |
| `REDIS_PASSWORD` | Contraseña de Redis |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | Cuenta de PostgreSQL |
| `SESSION_SECRET`, `JWT_SECRET` | Secretos de firma |
| `NUXT_APP_SECRET` | Secreto para firmar las URLs de las imágenes OG (al menos 32 caracteres). Sin él, las imágenes OG devuelven 500. Genérelo con `npx nuxt-og-image generate-secret` |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Inicio de sesión con Google |
| `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET` | Inicio de sesión con Facebook |
| `SENDGRID_API_KEY` | Clave de SendGrid |
| `MAIL_USER`, `MAIL_PASS` | Cuenta SMTP |

> [!IMPORTANT]
> La carpeta del proyecto debe llamarse `portfolio`. La configuración de Nginx busca los contenedores en esta carpeta.

---

## 🔒 Certificados SSL

- Después del primer despliegue, fuerza a Certbot a renovar los certificados sin la opción `--staging`.
- El script de renovación es `server/config/nginx/ssl_renew.sh`. Actualiza las rutas, luego agrega una tarea cron:

```bash
crontab -e
# Agrega esta línea:
0 12 * * * /home/bader/portfolio/server/config/nginx/ssl_renew.sh >> /var/log/cron.log 2>&1
```

---

## 💾 Copias de seguridad

Un servicio dedicado (`db-backup`) hace copias de PostgreSQL y MongoDB cada 24 horas.

| Elemento | Detalles |
| --- | --- |
| **Frecuencia** | Cada 24 horas |
| **Retención** | 7 días (`DEFAULT_CLEANUP_TIME`) |
| **Almacenamiento** | Volumen `backup-data` |
| **Fuera del servidor** | S3 (define las variables S3 en el archivo compose) |

```bash
docker logs db-backup        # Estado de las copias
docker exec db-backup ls -lh /backup   # Lista las copias
```

Lee el plan completo en [docs/BACKUPS.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/BACKUPS.md).

---

## 📧 Servidor de correo

El proyecto incluye Docker Mailserver en `mail.baderidris.com`.

- Registros DNS: MX, SPF, DKIM, DMARC y MTA-STS.
- Protección: Fail2Ban y cuotas.
- Gestiona las cuentas con el script `setup` del contenedor `mail`.

Guía completa: [docs/README.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/README.md).

---

## 🛡️ Seguridad

Fail2Ban está incluido para bloquear ataques de fuerza bruta y reducir el riesgo de DDoS. La configuración está en `server/config/fail2ban/`.

Lee más en [docs/SECURITY_HARDENING.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/SECURITY_HARDENING.md).

---

## ✅ Después del despliegue

1. Revisa los registros: `docker compose ps` y `docker compose logs -f`.
2. Abre tu dominio y prueba el inicio de sesión, el chat y el blog.
3. Confirma que la renovación de certificados funciona.
4. Confirma que el contenedor de copias crea una copia.

## 🔗 Páginas relacionadas

- [⚙️ Configuración](Configuration-es)
- [💻 Escritorio y móvil](Desktop-and-Mobile-es)
- [🛠️ Solución de problemas](Troubleshooting-es)
