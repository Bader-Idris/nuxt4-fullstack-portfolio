# 🛠️ Troubleshooting

**🌐 Language:** **English** · [العربية](Troubleshooting-ar) · [Español](Troubleshooting-es)

Common problems and their fixes.

---

## 🧰 Setup problems

| Problem | Fix |
| --- | --- |
| Build fails with old Node | Use **Node.js 24 or 26**. Run `node -v` and check the version. |
| `pnpm install` fails during Docker build | Run `pnpm config list && pnpm install --no-frozen-lockfile`. See [PNPM_STABILITY_GUIDE.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/PNPM_STABILITY_GUIDE.md). |
| Build fails on a weak server | Follow [weak_servers.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/weak_servers.md). |
| Database tables are missing | Run `pnpm dlx prisma migrate deploy && pnpm dlx prisma generate`. |
| Docker containers do not start | Check that Docker and Docker Compose are installed and running. |
| Variables are ignored | Check that the correct `.env` file exists and has all values. |

---

## 💻 Desktop problems

| Problem | Fix |
| --- | --- |
| Window is blank or missing on Linux | The app restarts with X11 by default. Check that you do not force Wayland. To use Wayland, pass `--ozone-platform=wayland` or set `ELECTRON_OZONE_PLATFORM_HINT=wayland`. |
| Tray icon is missing on Linux | Install `libayatana-appindicator3` or `libappindicator3`. |
| Snap build is skipped | Install `snapcraft`. The snap target needs it and `multipass`. |
| App closes completely from the tray | In the tray menu, turn off **Keep running in tray when window closes**, or turn it on. The setting is in `settings.json` in the app user data folder. |

---

## 📱 Mobile problems

| Problem | Fix |
| --- | --- |
| App crashes on start with push notifications | Add `android/app/google-services.json`. See the [Capacitor push guide](https://capacitorjs.com/docs/apis/push-notifications). |
| Layout is wrong on Android 15+ | Add `<item name="android:windowOptOutEdgeToEdgeEnforcement">true</item>` to every `Theme.AppCompat.*` style in `android/app/src/main/res/values/styles.xml`. |
| Native project has an old version | Change `version` in `package.json`, then run `pnpm cap sync`. |

---

## 🔔 Update banner problems

| Problem | Fix |
| --- | --- |
| Banner does not show | Check that the release tag is higher than `version` in `package.json` and is not a draft or pre-release. The app caches the result for 1 hour. |
| Banner shows an old dismissed tag | The app remembers the last closed tag in `localStorage` under `portfolio:release-dismissed`. |
| Release check fails in a fork | Set `GITHUB_RELEASE_REPO=owner/repo` before the build. |

---

## 📚 More help

- [README](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio#readme)
- [Troubleshooting in the main docs](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio#troubleshooting)
- [docs folder](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/tree/main/docs)
- Ask in [GitHub Discussions](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/discussions)
- Open an [issue](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/issues)
