# 💻 Desktop & Mobile

**🌐 Language:** **English** · [العربية](Desktop-and-Mobile-ar) · [Español](Desktop-and-Mobile-es)

This page shows how to build the Electron desktop app, the Capacitor mobile app, and Electrobun.

---

## 🖥️ Electron desktop app

Create the environment file:

```bash
cp .env.electron.example .env.electron
```

Build commands:

| Command | Target |
| --- | --- |
| `pnpm build:electron` | Current platform |
| `pnpm build:electron:all` | Windows, macOS, and Linux |
| `pnpm build:electron:win` | Windows |
| `pnpm build:electron:mac` | macOS |
| `pnpm build:electron:linux` | Linux |
| `pnpm build:electron:dir` | Unpackaged folder for tests |

> [!IMPORTANT]
> Use **Node.js 24 or 26**.

### Linux build

```bash
clear; pnpm config list && pnpm install --no-frozen-lockfile; pnpm run build:electron
```

Build files go to `release/<version>/<version>_<date>_<time>_linux_*`:

| Format | Install |
| --- | --- |
| **DEB** | `sudo apt install ./<file>.deb` |
| **AppImage** | `chmod +x <file>.AppImage && ./<file>.AppImage` |
| **Snap** | `sudo snap install --dangerous <file>.snap` |
| **RPM** | `sudo rpm -i <file>.rpm` |

### Linux runtime behavior

- The app uses X11 by default. On Wayland, it restarts itself with `--ozone-platform=x11`.
  To use Wayland, pass `--ozone-platform=wayland` or set `ELECTRON_OZONE_PLATFORM_HINT=wayland`.
- The tray icon is on by default. It needs `libayatana-appindicator3` (or `libappindicator3`).
- Closing the window keeps the app in the tray. The tray menu has a checkbox to turn this off.
  The choice is saved in `settings.json` in the app user data folder.

---

## 📱 Capacitor mobile app

### Setup

```bash
pnpm dlx cap add android ios
cp .env.capacitor.example .env.capacitor
```

For Android, install [Android Studio](https://developer.android.com/studio/install) and set:

- `ANDROID_HOME`
- `CAPACITOR_ANDROID_STUDIO_PATH`

> [!WARNING]
> Push notifications need `android/app/google-services.json`. Without it, the app can crash.
> See the [Capacitor push guide](https://capacitorjs.com/docs/apis/push-notifications).

### Build

```bash
pnpm generate
pnpm cap sync
pnpm cap open android   # or: pnpm cap open ios
```

### Icons

```bash
bunx capacitor-assets generate --assetPath "./app/assets" --ios --android
```

### Android 15+ fix

Add this line to every `Theme.AppCompat.*` style in `android/app/src/main/res/values/styles.xml`:

```xml
<item name="android:windowOptOutEdgeToEdgeEnforcement">true</item>
```

More details: [docs/capacitorjs/setup.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/capacitorjs/setup.md).

---

## ⚡ Electrobun desktop app

Electrobun is a light alternative to Electron that uses Bun and system web views.

```bash
bun run dev:electrobun       # Development with HMR
bun run build:electrobun     # Current platform
bun run build:electrobun:all # Windows, macOS, and Linux
```

Build files go to `./release/electrobun/${version}_${timestamp}/`.

---

## 🔔 App update notification

The Electron and Capacitor apps check GitHub Releases for a newer version.
Web builds skip this check.

- The app reads the latest release from
  `https://api.github.com/repos/<owner>/<repo>/releases/latest` on start and at most once per hour.
- The banner shows when the release tag is higher than the installed app version
  (for example, tag `v3.5.3` against app `3.5.2`).
- **View release** opens the release page in the default browser. The close button hides the banner for that tag.
- Draft releases, pre-releases, and tags that are not semver are ignored.
- The app needs internet access to `api.github.com`. No token is needed.
  The GitHub limit is 60 requests per hour per IP address. The 1 hour cache keeps the app below this limit.

### Configuration

| Setting | Value |
| --- | --- |
| **Release tag** | `v<major>.<minor>.<patch>`, for example `v3.5.3`. Publish it as a normal release, not a draft or a pre-release. |
| **App version** | `version` in `package.json`. Electron reads it with `msgRequestGetVersion`. Capacitor reads `appVersion` in `capacitor.config.js`, which also uses `package.json`. |
| **Release repository** | `GITHUB_RELEASE_REPO=owner/repo` before the build. Default: `Bader-Idris/nuxt4-fullstack-portfolio`. |

Steps to release a new version:

1. Raise `version` in `package.json`.
2. Rebuild the app.
3. For Capacitor, run `pnpm cap sync` so Android and iOS get the new version.
4. Publish the GitHub Release with tag `v<new version>`.

> [!NOTE]
> No extra permission or Content-Security-Policy change is needed.
> Electron uses the existing `msgRequestGetVersion` and `msgOpenExternalLink` IPC handlers.
> Capacitor uses the `@capacitor/app` and `@capacitor/browser` plugins.

## 🔗 Related pages

- [⚙️ Configuration](Configuration)
- [🛠️ Troubleshooting](Troubleshooting)
