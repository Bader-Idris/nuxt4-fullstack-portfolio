# 💻 Escritorio y móvil

**🌐 Idioma:** [English](Desktop-and-Mobile) · [العربية](Desktop-and-Mobile-ar) · **Español**

Esta página muestra cómo compilar la app de escritorio Electron, la app móvil Capacitor y Electrobun.

---

## 🖥️ App de escritorio Electron

Crea el archivo de entorno:

```bash
cp .env.electron.example .env.electron
```

Comandos de compilación:

| Comando | Destino |
| --- | --- |
| `pnpm build:electron` | Plataforma actual |
| `pnpm build:electron:all` | Windows, macOS y Linux |
| `pnpm build:electron:win` | Windows |
| `pnpm build:electron:mac` | macOS |
| `pnpm build:electron:linux` | Linux |
| `pnpm build:electron:dir` | Carpeta sin empaquetar para pruebas |

> [!IMPORTANT]
> Usa **Node.js 24 o 26**.

### Compilación en Linux

```bash
clear; pnpm config list && pnpm install --no-frozen-lockfile; pnpm run build:electron
```

Los archivos van a `release/<versión>/<versión>_<fecha>_<hora>_linux_*`:

| Formato | Instalación |
| --- | --- |
| **DEB** | `sudo apt install ./<archivo>.deb` |
| **AppImage** | `chmod +x <archivo>.AppImage && ./<archivo>.AppImage` |
| **Snap** | `sudo snap install --dangerous <archivo>.snap` |
| **RPM** | `sudo rpm -i <archivo>.rpm` |

### Comportamiento en Linux

- La app usa X11 por defecto. En Wayland, se reinicia con `--ozone-platform=x11`.
  Para usar Wayland, pasa `--ozone-platform=wayland` o define `ELECTRON_OZONE_PLATFORM_HINT=wayland`.
- El icono de bandeja está activo por defecto. Necesita `libayatana-appindicator3` (o `libappindicator3`).
- Al cerrar la ventana, la app sigue en la bandeja. El menú de bandeja tiene una casilla para desactivarlo.
  La elección se guarda en `settings.json` en la carpeta de datos de usuario de la app.

---

## 📱 App móvil Capacitor

### Configuración

```bash
pnpm dlx cap add android ios
cp .env.capacitor.example .env.capacitor
```

Para Android, instala [Android Studio](https://developer.android.com/studio/install) y define:

- `ANDROID_HOME`
- `CAPACITOR_ANDROID_STUDIO_PATH`

> [!WARNING]
> Las notificaciones push necesitan `android/app/google-services.json`. Sin él, la app puede cerrarse.
> Consulta la [guía de push de Capacitor](https://capacitorjs.com/docs/apis/push-notifications).

### Compilación

```bash
pnpm generate
pnpm cap sync
pnpm cap open android   # o: pnpm cap open ios
```

### Iconos

```bash
bunx capacitor-assets generate --assetPath "./app/assets" --ios --android
```

### Corrección para Android 15+

Agrega esta línea a cada estilo `Theme.AppCompat.*` en `android/app/src/main/res/values/styles.xml`:

```xml
<item name="android:windowOptOutEdgeToEdgeEnforcement">true</item>
```

Más detalles: [docs/capacitorjs/setup.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/capacitorjs/setup.md).

---

## ⚡ App de escritorio Electrobun

Electrobun es una alternativa ligera a Electron que usa Bun y las vistas web del sistema.

```bash
bun run dev:electrobun       # Desarrollo con HMR
bun run build:electrobun     # Plataforma actual
bun run build:electrobun:all # Windows, macOS y Linux
```

Los archivos van a `./release/electrobun/${version}_${timestamp}/`.

---

## 🔔 Notificación de actualización de la app

Las apps Electron y Capacitor consultan GitHub Releases para ver si hay una versión más reciente.
Las compilaciones web omiten esta consulta.

- La app lee la última versión desde
  `https://api.github.com/repos/<owner>/<repo>/releases/latest` al iniciar y como máximo una vez por hora.
- El aviso aparece cuando la etiqueta de la versión es mayor que la versión instalada
  (por ejemplo, etiqueta `v3.5.3` frente a app `3.5.2`).
- **Ver versión** abre la página de la versión en el navegador predeterminado. El botón de cerrar oculta el aviso para esa etiqueta.
- Se ignoran las versiones en borrador, las preversiones y las etiquetas que no son semver.
- La app necesita acceso a internet a `api.github.com`. No se necesita ningún token.
  El límite de GitHub es de 60 solicitudes por hora por dirección IP. La caché de 1 hora mantiene la app por debajo de este límite.

### Configuración

| Ajuste | Valor |
| --- | --- |
| **Etiqueta de versión** | `v<mayor>.<menor>.<parche>`, por ejemplo `v3.5.3`. Publícala como versión normal, no como borrador ni preversión. |
| **Versión de la app** | `version` en `package.json`. Electron la lee con `msgRequestGetVersion`. Capacitor lee `appVersion` en `capacitor.config.js`, que también usa `package.json`. |
| **Repositorio de versiones** | `GITHUB_RELEASE_REPO=owner/repo` antes de compilar. Predeterminado: `Bader-Idris/nuxt4-fullstack-portfolio`. |

Pasos para publicar una nueva versión:

1. Sube `version` en `package.json`.
2. Vuelve a compilar la app.
3. En Capacitor, ejecuta `pnpm cap sync` para que Android e iOS reciban la nueva versión.
4. Publica la versión de GitHub con la etiqueta `v<nueva versión>`.

> [!NOTE]
> No se necesita ningún permiso adicional ni cambio en la Política de seguridad de contenido (CSP).
> Electron usa los manejadores IPC existentes `msgRequestGetVersion` y `msgOpenExternalLink`.
> Capacitor usa los plugins `@capacitor/app` y `@capacitor/browser`.

## 🔗 Páginas relacionadas

- [⚙️ Configuración](Configuration-es)
- [🛠️ Solución de problemas](Troubleshooting-es)
