# 📦 Deployment

**🌐 Language:** **English** · [العربية](Deployment-ar) · [Español](Deployment-es)

This page shows how to run the project on a production server with Docker, SSL, backups, and mail.

---

## 🐳 Deployment options

### Option A: Pre-built Docker image (recommended)

Pull the ready image from [Docker Hub](https://hub.docker.com/r/baderidris/nuxt-portfolio) instead of building on the server.

> [!CAUTION]
> Do not build on a server with limited memory. For weak servers, read [weak_servers.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/weak_servers.md).

### Option B: Production Docker with SSL

```bash
docker compose -f ./a.prod-certbot.yml up -d --build
```

### Option C: Secrets-safe SSL template (recommended for new servers)

`compose.ssl.yaml` uses environment variables for all secrets.

```bash
cp .env.ssl.example .env.production
# Fill in all values in .env.production
docker compose -f compose.ssl.yaml --env-file .env.production up -d
```

| Variable | Description |
| --- | --- |
| `DOMAIN` | Root domain, for example `baderidris.com` |
| `MAIL_HOSTNAME` | Mail server name, for example `mail.baderidris.com` |
| `CERTBOT_EMAIL` | Email for Let's Encrypt notices |
| `MONGO_INITDB_ROOT_USERNAME`, `MONGO_INITDB_ROOT_PASSWORD` | MongoDB root account |
| `REDIS_PASSWORD` | Redis password |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | PostgreSQL account |
| `SESSION_SECRET`, `JWT_SECRET` | Signing secrets |
| `NUXT_APP_SECRET` | Secret for OG image URL signing (at least 32 characters). Without it, OG images return 500. Generate it with `npx nuxt-og-image generate-secret` |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google login |
| `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET` | Facebook login |
| `SENDGRID_API_KEY` | SendGrid key |
| `MAIL_USER`, `MAIL_PASS` | SMTP account |

> [!IMPORTANT]
> The project directory must be named `portfolio`. The Nginx configuration looks for containers in this directory.

---

## 🔒 SSL certificates

- After the first deploy, force Certbot to renew the certificates without the `--staging` flag.
- The renewal script is `server/config/nginx/ssl_renew.sh`. Update the paths in it, then add a cron job:

```bash
crontab -e
# Add this line:
0 12 * * * /home/bader/portfolio/server/config/nginx/ssl_renew.sh >> /var/log/cron.log 2>&1
```

---

## 💾 Backups

A dedicated backup service (`db-backup`) backs up PostgreSQL and MongoDB every 24 hours.

| Item | Details |
| --- | --- |
| **Schedule** | Every 24 hours |
| **Retention** | 7 days (`DEFAULT_CLEANUP_TIME`) |
| **Storage** | `backup-data` volume |
| **Off-site** | S3 (set the S3 variables in the compose file) |

```bash
docker logs db-backup        # Backup status
docker exec db-backup ls -lh /backup   # List backups
```

Read the full plan in [docs/BACKUPS.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/BACKUPS.md).

---

## 📧 Mail server

The project includes a Docker Mailserver setup at `mail.baderidris.com`.

- DNS records: MX, SPF, DKIM, DMARC, and MTA-STS.
- Protection: Fail2Ban and quotas.
- Manage accounts with the `setup` script in the `mail` container.

Full guide: [docs/README.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/README.md).

---

## 🛡️ Security

Fail2Ban is included to block brute-force attacks and reduce DDoS risk. The configuration is in `server/config/fail2ban/`.

Read more in [docs/SECURITY_HARDENING.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/SECURITY_HARDENING.md).

---

## ✅ After deployment

1. Check the logs: `docker compose ps` and `docker compose logs -f`.
2. Open your domain and test login, chat, and the blog.
3. Confirm that certificate renewal works.
4. Confirm that the backup container makes a backup.

## 🔗 Related pages

- [⚙️ Configuration](Configuration)
- [💻 Desktop & Mobile](Desktop-and-Mobile)
- [🛠️ Troubleshooting](Troubleshooting)
