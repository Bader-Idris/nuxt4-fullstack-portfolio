# ⚙️ Configuration

**🌐 Language:** **English** · [العربية](Configuration-ar) · [Español](Configuration-es)

This page lists the environment files and the main variables.

---

## 📁 Environment files

| File | Use |
| --- | --- |
| `.env` | Main web application |
| `.env.electron` | Electron desktop app |
| `.env.capacitor` | Capacitor mobile app |
| `.env.production` | Production Docker with SSL |

Start from the example files:

```bash
cp .env.example .env
cp .env.electron.example .env.electron
cp .env.capacitor.example .env.capacitor
```

> [!CAUTION]
> Do not commit real secrets. Keep `.env` files out of Git.

---

## 🔑 Main variables

### Application

| Variable | Description |
| --- | --- |
| `DOMAIN_NAME` | Public site URL, for example `https://baderidris.com` |
| `NUXT_SITE_URL` | Site URL used by SEO and sitemap |
| `NUXT_SITE_NAME` | Site name |
| `SOCKET_URL` | WebSocket URL for Socket.IO |
| `SESSION_SECRET` | Secret for signing sessions |
| `JWT_SECRET` | Secret for signing JWT tokens |
| `NUXT_APP_SECRET` | Secret for OG image URL signing (at least 32 characters). Generate it with `npx nuxt-og-image generate-secret` |

### Databases and cache

| Variable | Description |
| --- | --- |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | PostgreSQL connection |
| `MONGO_INITDB_ROOT_USERNAME`, `MONGO_INITDB_ROOT_PASSWORD` | MongoDB root account |
| `REDIS_URL` | Redis connection URL |

### Mail and notifications

| Variable | Description |
| --- | --- |
| `MAIL_HOST`, `MAIL_USER`, `MAIL_PASS`, `MAIL_FROM` | SMTP account for outgoing mail |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` | Web push keys. Create them with `pnpm vapid-generate` |
| `SENDGRID_API_KEY` | SendGrid key for transactional email (optional) |

### Login

| Variable | Description |
| --- | --- |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google login |
| `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET` | Facebook login |

### Analytics (optional)

| Variable | Description |
| --- | --- |
| `GOOGLE_TAG_MANAGER_ID` | Google Tag Manager |
| `GOOGLE_ANALYTICS_MEASUREMENT_ID` | Google Analytics |
| `CLARITY_ID` | Microsoft Clarity |

### App update notification

| Variable | Default | Description |
| --- | --- | --- |
| `GITHUB_RELEASE_REPO` | `Bader-Idris/nuxt4-fullstack-portfolio` | GitHub repository (`owner/repo`) that the desktop and mobile apps check for new releases |

> [!NOTE]
> Set `GITHUB_RELEASE_REPO` in `.env.electron`, `.env.capacitor`, or `.env` **before the build**. See [Desktop & Mobile](Desktop-and-Mobile#-app-update-notification).

---

## 🛠️ Platform flags

Nuxt reads these flags at build time:

| Variable | Effect |
| --- | --- |
| `IS_ELECTRON=true` | Build the Electron desktop app |
| `IS_CAPACITOR=true` | Build the Capacitor mobile app |
| `IS_ELECTROBUN=true` | Build with Electrobun |
| `NUXT_SSR=false` | Disable server-side rendering |
| `NUXT_GZIP=false` | Disable gzip and brotli compression of assets |

The build scripts in `package.json` set these flags for you. You do not need to set them by hand.

---

## 🗄️ Admin user

To make a user an admin, update the role in MongoDB:

```js
db.users.updateOne(
  { "email": "contact@baderidris.com" },
  { $set: { "role": "admin" } }
)
```

---

## 📚 More documentation

- [Mail server setup](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/README.md)
- [Backups](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/BACKUPS.md)
- [Security hardening](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/SECURITY_HARDENING.md)
- [Capacitor setup](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/capacitorjs/setup.md)
