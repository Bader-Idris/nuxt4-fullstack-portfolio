<div align="center">

# 🚀 Aplicación Full-Stack de Portafolio

**Una plataforma completa de portafolio, blog y comunicación en tiempo real construida con Nuxt 4.**

[![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt&logoColor=white)](https://nuxt.com)
[![Vue](https://img.shields.io/badge/Vue-3-4FC08D?logo=vue.js&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)](https://www.docker.com)
[![Electron](https://img.shields.io/badge/Electron-Escritorio-47848F?logo=electron&logoColor=white)](https://www.electronjs.org)
[![Capacitor](https://img.shields.io/badge/Capacitor-Móvil-119EFF?logo=capacitor&logoColor=white)](https://capacitorjs.com)

[🌐 Sitio web](https://baderidris.com) · [💬 Debates](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/discussions) · [🐛 Problemas](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/issues)

**🌐 Idioma:** [English](Home) · [العربية](Home-ar) · **Español**

</div>

---

## ✨ Qué incluye

| Función | Detalles |
| --- | --- |
| 🎨 **Portafolio** | Proyectos, habilidades y demos en 3D con Three.js |
| ✍️ **Blog** | Editor de texto enriquecido (TipTap) con contenido completo |
| 💬 **Chat en tiempo real** | Chat con Socket.IO y salas |
| 📹 **Llamadas de audio y video** | Llamadas WebRTC entre usuarios |
| 🔐 **Autenticación** | Sesiones seguras, roles e inicio de sesión con Google y Facebook |
| 🔔 **Notificaciones** | Notificaciones push web |
| 🌍 **Idiomas** | Inglés, español y árabe, con soporte de derecha a izquierda |
| 📱 **PWA** | Aplicación web instalable |
| 💻 **App de escritorio** | Electron para Linux, Windows y macOS, además de Electrobun |
| 📲 **App móvil** | Capacitor para Android e iOS |
| 🐳 **Docker** | Pila completa con PostgreSQL, MongoDB y Redis |
| 🛡️ **Listo para producción** | Nginx, SSL (Certbot), Fail2Ban y copias de seguridad diarias |

## 🧭 Mapa de la wiki

| Página | Qué encontrarás |
| --- | --- |
| [🚀 Primeros pasos](Getting-Started-es) | Requisitos, instalación y primera ejecución |
| [⚙️ Configuración](Configuration-es) | Archivos de entorno, variables y servicios |
| [📦 Despliegue](Deployment-es) | Docker en producción, SSL, copias de seguridad y servidor de correo |
| [💻 Escritorio y móvil](Desktop-and-Mobile-es) | Electron, Capacitor, Electrobun y actualizaciones de la app |
| [🛠️ Solución de problemas](Troubleshooting-es) | Problemas comunes y sus soluciones |

## ⚡ Inicio rápido

```bash
git clone https://github.com/Bader-Idris/nuxt4-fullstack-portfolio.git ./portfolio
cd portfolio
cp .env.example .env
pnpm install
pnpm dlx prisma migrate deploy && pnpm dlx prisma generate
pnpm dev
```

> [!IMPORTANT]
> Usa **Node.js 24 o 26** y **pnpm**. Node 18 falla.

Para la configuración completa con todos los servicios, inicia Docker:

```bash
docker compose -f b.dev.yml up -d --build
```

Luego abre `http://localhost:3000`.

## 🧱 Tecnologías

| Capa | Herramientas |
| --- | --- |
| **Frontend** | Nuxt 4, Vue 3, TypeScript, Pinia, Vue I18n, Three.js, GSAP |
| **Backend** | Nitro, Socket.IO, Prisma, Drizzle ORM, Mongoose |
| **Datos** | PostgreSQL 18, MongoDB 8, Redis |
| **Apps** | Electron, Electrobun, Capacitor 8 |
| **Infraestructura** | Docker Compose, Nginx, Certbot, Fail2Ban, Docker Mailserver |

## 🤝 Comunidad

- Haz preguntas y comparte ideas en [GitHub Discussions](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/discussions).
- Informa errores en [GitHub Issues](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/issues).
- Lee la guía completa en el [README en español](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/README.es.md).
