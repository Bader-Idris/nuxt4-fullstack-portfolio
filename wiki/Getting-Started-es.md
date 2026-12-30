# 🚀 Primeros pasos

**🌐 Idioma:** [English](Getting-Started) · [العربية](Getting-Started-ar) · **Español**

Esta página muestra cómo instalar y ejecutar el proyecto por primera vez.

---

## 📋 Requisitos

| Herramienta | Versión | Notas |
| --- | --- | --- |
| [Node.js](https://nodejs.org/) | **24 o 26** | Node 18 falla |
| [pnpm](https://pnpm.io/) | 12.x | Gestor de paquetes recomendado |
| [Docker](https://docs.docker.com/get-docker/) + Compose | Última | Ejecuta PostgreSQL, MongoDB y Redis |
| [Git](https://git-scm.com/) | Última | En Windows, usa Git Bash |

> [!IMPORTANT]
> Si tu terminal usa Node 18, pon Node 24 o 26 primero en `PATH`. Ejecuta `node -v` y comprueba que muestra `v24.x` o `v26.x`.

---

## 📥 Clonar el repositorio

```bash
git clone https://github.com/Bader-Idris/nuxt4-fullstack-portfolio.git ./portfolio
cd portfolio
```

> [!NOTE]
> Usa `portfolio` como nombre de la carpeta. La configuración de Nginx en producción espera este nombre.

---

## 🔧 Instalación

### 1. Crear el archivo de entorno

```bash
cp .env.example .env
# Edita .env con tus valores
```

### 2. Instalar dependencias

```bash
pnpm install
```

> [!TIP]
> Si la compilación falla por versiones de dependencias, ejecuta:
> `pnpm config list && pnpm install --no-frozen-lockfile`

### 3. Preparar la base de datos

La migración es independiente de la compilación. Ejecútala una vez antes del primer inicio:

```bash
pnpm dlx prisma migrate deploy
pnpm dlx prisma generate
```

---

## 🏃 Ejecutar el proyecto

### Desarrollo local

```bash
pnpm dev
```

Abre `http://localhost:3000`.

### Desarrollo completo con Docker

Usa Docker para ejecutar la app con todos los servicios:

```bash
docker compose -f b.dev.yml up -d --build
```

| Servicio | Dirección |
| --- | --- |
| Aplicación | `http://localhost:3000` |
| PostgreSQL, MongoDB, Redis | Configurados por Docker Compose |

---

## 🏗️ Compilar para producción

```bash
pnpm build
pnpm preview
```

Para la compilación de producción con Docker, ve a [Despliegue](Deployment-es).

---

## 📱 Otras plataformas

- **App de escritorio Electron:** `pnpm build:electron` — consulta [Escritorio y móvil](Desktop-and-Mobile-es).
- **App móvil Capacitor:** `pnpm generate` y luego `pnpm cap sync` — consulta [Escritorio y móvil](Desktop-and-Mobile-es).

## 🔗 Siguientes pasos

- [⚙️ Configuración](Configuration-es) — variables de entorno y servicios.
- [📦 Despliegue](Deployment-es) — configuración del servidor de producción.
- [🛠️ Solución de problemas](Troubleshooting-es) — soluciones a problemas comunes.
