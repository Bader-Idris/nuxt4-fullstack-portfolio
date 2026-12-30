# 🛠️ Solución de problemas

**🌐 Idioma:** [English](Troubleshooting) · [العربية](Troubleshooting-ar) · **Español**

Problemas comunes y sus soluciones.

---

## 🧰 Problemas de instalación

| Problema | Solución |
| --- | --- |
| La compilación falla por Node antiguo | Usa **Node.js 24 o 26**. Ejecuta `node -v` y revisa la versión. |
| `pnpm install` falla en Docker | Ejecuta `pnpm config list && pnpm install --no-frozen-lockfile`. Consulta [PNPM_STABILITY_GUIDE.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/docs/PNPM_STABILITY_GUIDE.md). |
| La compilación falla en un servidor con pocos recursos | Sigue [weak_servers.md](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/weak_servers.md). |
| Faltan tablas en la base de datos | Ejecuta `pnpm dlx prisma migrate deploy && pnpm dlx prisma generate`. |
| Los contenedores Docker no inician | Comprueba que Docker y Docker Compose estén instalados y activos. |
| Las variables no se aplican | Comprueba que exista el archivo `.env` correcto y que tenga todos los valores. |

---

## 💻 Problemas de escritorio

| Problema | Solución |
| --- | --- |
| La ventana está en blanco o no aparece en Linux | La app se reinicia con X11 por defecto. Comprueba que no fuerces Wayland. Para usar Wayland, pasa `--ozone-platform=wayland` o define `ELECTRON_OZONE_PLATFORM_HINT=wayland`. |
| Falta el icono de bandeja en Linux | Instala `libayatana-appindicator3` o `libappindicator3`. |
| La compilación de Snap se omite | Instala `snapcraft`. El destino snap lo necesita, junto con `multipass`. |
| La app se cierra por completo desde la bandeja | En el menú de bandeja, activa o desactiva **Keep running in tray when window closes**. El ajuste está en `settings.json` en la carpeta de datos de usuario de la app. |

---

## 📱 Problemas móviles

| Problema | Solución |
| --- | --- |
| La app se cierra al iniciar con notificaciones push | Agrega `android/app/google-services.json`. Consulta la [guía de push de Capacitor](https://capacitorjs.com/docs/apis/push-notifications). |
| El diseño se ve mal en Android 15+ | Agrega `<item name="android:windowOptOutEdgeToEdgeEnforcement">true</item>` a cada estilo `Theme.AppCompat.*` en `android/app/src/main/res/values/styles.xml`. |
| El proyecto nativo tiene una versión antigua | Cambia `version` en `package.json` y ejecuta `pnpm cap sync`. |

---

## 🔔 Problemas del aviso de actualización

| Problema | Solución |
| --- | --- |
| El aviso no aparece | Comprueba que la etiqueta de la versión sea mayor que `version` en `package.json` y que no sea borrador ni preversión. La app guarda el resultado en caché durante 1 hora. |
| Aparece un aviso de una etiqueta cerrada | La app recuerda la última etiqueta cerrada en `localStorage` con la clave `portfolio:release-dismissed`. |
| La consulta falla en un fork | Define `GITHUB_RELEASE_REPO=owner/repo` antes de compilar. |

---

## 📚 Más ayuda

- [README en español](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/blob/main/README.es.md)
- [Carpeta docs](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/tree/main/docs)
- Pregunta en [GitHub Discussions](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/discussions)
- Abre un [issue](https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/issues)
