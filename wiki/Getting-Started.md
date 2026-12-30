# 🚀 Getting Started

**🌐 Language:** **English** · [العربية](Getting-Started-ar) · [Español](Getting-Started-es)

This page shows you how to install and run the project for the first time.

---

## 📋 Prerequisites

| Tool | Version | Notes |
| --- | --- | --- |
| [Node.js](https://nodejs.org/) | **24 or 26** | Node 18 fails |
| [pnpm](https://pnpm.io/) | 12.x | Recommended package manager |
| [Docker](https://docs.docker.com/get-docker/) + Compose | Latest | Runs PostgreSQL, MongoDB, and Redis |
| [Git](https://git-scm.com/) | Latest | On Windows, use Git Bash |

> [!IMPORTANT]
> If your shell uses Node 18, put Node 24 or 26 first in `PATH`. Run `node -v` and check that it shows `v24.x` or `v26.x`.

---

## 📥 Clone the repository

```bash
git clone https://github.com/Bader-Idris/nuxt4-fullstack-portfolio.git ./portfolio
cd portfolio
```

> [!NOTE]
> Use `portfolio` as the folder name. The production Nginx configuration expects this name.

---

## 🔧 Setup

### 1. Create the environment file

```bash
cp .env.example .env
# Edit .env with your values
```

### 2. Install dependencies

```bash
pnpm install
```

> [!TIP]
> If the build fails because of dependency versions, run:
> `pnpm config list && pnpm install --no-frozen-lockfile`

### 3. Prepare the database

Database migration is separate from the build. Run it once before the first start:

```bash
pnpm dlx prisma migrate deploy
pnpm dlx prisma generate
```

---

## 🏃 Run the project

### Local development

```bash
pnpm dev
```

Open `http://localhost:3000`.

### Full development with Docker

Use Docker to run the app with all backend services:

```bash
docker compose -f b.dev.yml up -d --build
```

| Service | Address |
| --- | --- |
| Application | `http://localhost:3000` |
| PostgreSQL, MongoDB, Redis | Configured by Docker Compose |

---

## 🏗️ Build for production

```bash
pnpm build
pnpm preview
```

For the Docker production build, go to [Deployment](Deployment).

---

## 📱 Other platforms

- **Electron desktop app:** `pnpm build:electron` — see [Desktop & Mobile](Desktop-and-Mobile).
- **Capacitor mobile app:** `pnpm generate` then `pnpm cap sync` — see [Desktop & Mobile](Desktop-and-Mobile).

## 🔗 Next steps

- [⚙️ Configuration](Configuration) — environment variables and services.
- [📦 Deployment](Deployment) — production server setup.
- [🛠️ Troubleshooting](Troubleshooting) — fixes for common problems.
