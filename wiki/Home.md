<div align="center">

# 🚀 Portfolio Full-Stack Application

**A complete portfolio, blog, and real-time communication platform built with Nuxt 4.**

[![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt&logoColor=white)](https://nuxt.com)
[![Vue](https://img.shields.io/badge/Vue-3-4FC08D?logo=vue.js&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)](https://www.docker.com)
[![Electron](https://img.shields.io/badge/Electron-Desktop-47848F?logo=electron&logoColor=white)](https://www.electronjs.org)
[![Capacitor](https://img.shields.io/badge/Capacitor-Mobile-119EFF?logo=capacitor&logoColor=white)](https://capacitorjs.com)

[🌐 Website](https://baderidris.com) · [💬 Discussions](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/discussions) · [🐛 Issues](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/issues)

**🌐 Language:** **English** · [العربية](Home-ar) · [Español](Home-es)

</div>

---

## ✨ What is inside

| Feature | Details |
| --- | --- |
| 🎨 **Portfolio** | Projects, skills, and 3D demos with Three.js |
| ✍️ **Blog** | Rich text editor (TipTap) with full content support |
| 💬 **Real-time chat** | Socket.IO chat with rooms |
| 📹 **Audio & video calls** | WebRTC calls between users |
| 🔐 **Authentication** | Secure sessions, roles, and Google / Facebook login |
| 🔔 **Notifications** | Web push notifications |
| 🌍 **Languages** | English, Spanish, and Arabic with right-to-left support |
| 📱 **PWA** | Installable web app |
| 💻 **Desktop app** | Electron for Linux, Windows, and macOS, plus Electrobun |
| 📲 **Mobile app** | Capacitor for Android and iOS |
| 🐳 **Docker** | Full stack with PostgreSQL, MongoDB, and Redis |
| 🛡️ **Production ready** | Nginx, SSL (Certbot), Fail2Ban, and daily backups |

## 🧭 Wiki map

| Page | What you find |
| --- | --- |
| [🚀 Getting Started](Getting-Started) | Prerequisites, installation, and first run |
| [⚙️ Configuration](Configuration) | Environment files, variables, and services |
| [📦 Deployment](Deployment) | Production Docker, SSL, backups, and mail server |
| [💻 Desktop & Mobile](Desktop-and-Mobile) | Electron, Capacitor, Electrobun, and app updates |
| [🛠️ Troubleshooting](Troubleshooting) | Common problems and fixes |

## ⚡ Quick start

```bash
git clone https://github.com/Bader-Idris/nuxt4-fullstack-portfolio.git ./portfolio
cd portfolio
cp .env.example .env
pnpm install
pnpm dlx prisma migrate deploy && pnpm dlx prisma generate
pnpm dev
```

> [!IMPORTANT]
> Use **Node.js 24 or 26** and **pnpm**. Node 18 fails.

For the full setup with all backend services, start Docker:

```bash
docker compose -f b.dev.yml up -d --build
```

Then open `http://localhost:3000`.

## 🧱 Tech stack

| Layer | Tools |
| --- | --- |
| **Frontend** | Nuxt 4, Vue 3, TypeScript, Pinia, Vue I18n, Three.js, GSAP |
| **Backend** | Nitro, Socket.IO, Prisma, Drizzle ORM, Mongoose |
| **Data** | PostgreSQL 18, MongoDB 8, Redis |
| **Apps** | Electron, Electrobun, Capacitor 8 |
| **Infra** | Docker Compose, Nginx, Certbot, Fail2Ban, Docker Mailserver |

## 🤝 Community

- Ask questions and share ideas in [GitHub Discussions](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/discussions).
- Report bugs in [GitHub Issues](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/issues).
- Read the full guide in the [README](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio#readme).
