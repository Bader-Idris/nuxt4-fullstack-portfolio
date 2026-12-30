import {
  app,
  BrowserWindow,
  type RenderProcessGoneDetails,
  Menu,
  Tray,
  session,
  Notification,
} from "electron";
import path from "node:path";
import { URL } from "node:url";
import fs from "node:fs";
import Constants, { MAIN_DIST } from "./utils/Constants";
import { initializeIPCs } from "./IPCs";
import menuTemplate from "./utils/menu-template";
import { getSettings, saveSettings } from "./utils/settings";

let tray: Tray | null = null;
let trayIconPath: string | null = null;
let mainWindow: BrowserWindow | null = null;
let isQuitting = false;

// Tell the user once, after the first close-to-tray, that the app still runs.
const showTrayHintOnce = (iconPath: string | null): void => {
  const settings = getSettings();
  if (settings.trayHintShown) {
    return;
  }
  settings.trayHintShown = true;
  saveSettings(settings);

  try {
    if (!Notification.isSupported()) {
      return;
    }
    new Notification({
      title: Constants.APP_NAME,
      body: 'The app is still running in the tray. Click the tray icon to open it again. Use "Exit" in the tray menu to close the app, or turn off "Keep running in tray" there.',
      icon: iconPath || undefined,
    }).show();
  } catch (error) {
    console.error("[Electron Main] Failed to show tray notification:", error);
  }
};

// Make sure tray "hide to tray" does not block a real quit (menu, OS, updater)
app.on("before-quit", () => {
  isQuitting = true;
});

app.on("will-quit", () => {
  if (tray && !tray.isDestroyed()) {
    tray.destroy();
    tray = null;
  }
});

const exitApp = (mw: BrowserWindow): void => {
  isQuitting = true;
  if (mw && !mw.isDestroyed()) {
    mw.hide();
  }
  if (mw && !mw.isDestroyed()) {
    mw.destroy();
  }
  app.exit();
};

const createMainWindow = async (): Promise<BrowserWindow> => {
  mainWindow = new BrowserWindow({
    title: Constants.APP_NAME,
    show: false,
    width: 1200,
    height: 800,
    useContentSize: true,
    webPreferences: {
      ...Constants.DEFAULT_WEB_PREFERENCES,
      preload: path.join(MAIN_DIST, "preload", "index.js"),
      webviewTag: false,
    },
  });

  mainWindow.setMenu(null); // Disable default menu

  const menu = Menu.buildFromTemplate(menuTemplate);
  Menu.setApplicationMenu(menu);

  // Define user tasks for the taskbar context menu
  if (process.platform === "win32") {
    const userTasks: Electron.Task[] = [
      {
        program: process.execPath,
        arguments: "",
        title: "New Window",
        description: "Open a new window",
        iconPath: process.execPath,
        iconIndex: 0,
      },
    ];

    try {
      app.setUserTasks(userTasks);
    } catch (error) {
      console.error("Error setting user tasks:", error);
    }
  }

  mainWindow.on("close", (event: any): void => {
    if (tray && !isQuitting && getSettings().minimizeToTray) {
      event.preventDefault();
      mainWindow?.hide();
      showTrayHintOnce(trayIconPath);
    }
  });

  // Open devTools in dev mode
  mainWindow.webContents.on("did-frame-finish-load", (): void => {
    if (Constants.IS_DEV_ENV) {
      mainWindow?.webContents.openDevTools();
    }
  });

  mainWindow.once("ready-to-show", (): void => {
    mainWindow?.show();
    mainWindow?.focus();
  });

  // Initialize IPC Communication
  initializeIPCs();

  if (process.env.VITE_DEV_SERVER_URL) {
    await mainWindow.loadURL(`http://localhost:${process.env.PORT}`);
  } else {
    console.log("[Electron Main] Loading file:", Constants.APP_INDEX_URL_PROD);
    console.log("[Electron Main] Resources path:", process.resourcesPath);
    console.log("[Electron Main] App path:", app.getAppPath());

    // Determine the base directory for unpacked assets
    const resourcesBase =
      process.resourcesPath ||
      path.join(path.dirname(app.getAppPath()), "resources");
    const unpackedBase = path.join(resourcesBase, "app.asar.unpacked");

    console.log("[Electron Main] Resources base:", resourcesBase);
    console.log("[Electron Main] Unpacked base:", unpackedBase);

    // Dynamically build the list of app assets from the public directory
    const appAssetPatterns = [
      "_nuxt/",
      "builds/",
      "__nuxt_content/",
      "favicon",
    ];
    try {
      const publicDir = process.env.VITE_PUBLIC;
      if (publicDir && fs.existsSync(publicDir)) {
        const items = fs.readdirSync(publicDir);
        items.forEach((item) => {
          try {
            if (publicDir) {
              const isDir = fs
                .statSync(path.join(publicDir, item))
                .isDirectory();
              appAssetPatterns.push(isDir ? `${item}/` : item);
            }
          } catch {
            /* ignore */
          }
        });
      }
    } catch (e) {
      console.error("[Electron Main] Failed to read public assets:", e);
    }
    const isAppAssetList = [
      ...new Set(appAssetPatterns.map((p) => p.toLowerCase())),
    ];

    // Set up file protocol interceptor
    session.defaultSession.protocol.interceptFileProtocol(
      "file",
      (request, callback) => {
        const parsedUrl = new URL(request.url);
        let pathname = decodeURIComponent(parsedUrl.pathname);

        console.log(`[Electron Protocol] Raw pathname: ${pathname}`);

        if (process.platform === "win32") {
          if (/^\/[A-Z]:\//i.test(pathname)) {
            pathname = pathname.substring(1);
            console.log(
              `[Electron Protocol] Windows path detected: ${pathname}`,
            );
          }
        }

        const normalizedPath = pathname.replace(/\\/g, "/").toLowerCase();
        
        // Prevent intercepting API and Socket.io routes as local files
        if (normalizedPath.includes("/api/") || normalizedPath.includes("/socket.io/")) {
          console.log(`[Electron Protocol] Bypassing file interceptor for dynamic route: ${pathname}`);
          return callback({ statusCode: 404 });
        }

        const isAppAsset = isAppAssetList.some((pattern) => {
          const cleanNormalized = normalizedPath.replace(/^[a-z]:\//, "");
          return (
            cleanNormalized.startsWith(pattern) ||
            normalizedPath.startsWith("/" + pattern)
          );
        });

        if (isAppAsset) {
          let cleanPath = pathname.replace(/^[/\\]+/, "");
          if (/^[A-Z]:\//i.test(cleanPath)) {
            cleanPath = cleanPath.substring(3);
          }

          // Function to check and serve file or directory index
          const tryServe = (basePath: string, subPath: string, callback: any, next: () => void) => {
            const fullPath = path.join(basePath, subPath);
            fs.stat(fullPath, (err, stats) => {
              if (!err) {
                if (stats.isFile()) {
                  console.log(`[Electron Protocol] Serving file: ${fullPath}`);
                  return callback({ path: fullPath });
                } else if (stats.isDirectory()) {
                  const indexPath = path.join(fullPath, "index.html");
                  fs.stat(indexPath, (indexErr, indexStats) => {
                    if (!indexErr && indexStats.isFile()) {
                      console.log(`[Electron Protocol] Serving directory index: ${indexPath}`);
                      return callback({ path: indexPath });
                    }
                    next();
                  });
                  return;
                }
              }
              next();
            });
          };

          // Try unpacked public -> unpacked alt -> ASAR public -> Fallback to main index
          tryServe(path.join(unpackedBase, ".output", "public"), cleanPath, callback, () => {
            tryServe(path.join(unpackedBase, ".output"), cleanPath, callback, () => {
              tryServe(path.join(resourcesBase, "app.asar", ".output", "public"), cleanPath, callback, () => {
                console.warn(`[Electron Protocol] Asset not found, falling back to root index.html: ${cleanPath}`);
                callback({ path: Constants.APP_INDEX_URL_PROD });
              });
            });
          });
        } else {
          if (process.platform === "win32") {
            const winPath = pathname
              .replace(/^[/\\]+/, "")
              .replace(/\//g, "\\");
            callback({ path: winPath });
          } else {
            callback({ path: pathname });
          }
        }
      },
    );

    await mainWindow.loadFile(Constants.APP_INDEX_URL_PROD);
  }

  // Create the tray on all platforms (Windows, macOS and Linux)
  createTray();

  return mainWindow;
};

const createErrorWindow = async (
  errorWindow: BrowserWindow | null,
  mw: BrowserWindow | null,
  _details?: RenderProcessGoneDetails,
): Promise<BrowserWindow> => {
  if (!Constants.IS_DEV_ENV) {
    mw?.hide();
  }

  errorWindow = new BrowserWindow({
    title: Constants.APP_NAME,
    show: false,
    resizable: Constants.IS_DEV_ENV,
    webPreferences: {
      ...Constants.DEFAULT_WEB_PREFERENCES,
      preload: path.join(MAIN_DIST, "preload", "index.js"),
    },
  });

  errorWindow.setMenu(null);

  if (process.env.VITE_DEV_SERVER_URL) {
    await errorWindow.loadURL(`${Constants.APP_INDEX_URL_DEV}#/error`);
  } else {
    await errorWindow.loadFile(Constants.APP_INDEX_URL_PROD, { hash: "error" });
  }

  errorWindow.on("ready-to-show", (): void => {
    if (!Constants.IS_DEV_ENV && mw && !mw.isDestroyed()) {
      mw.destroy();
    }
    errorWindow?.show();
    errorWindow?.focus();
  });

  errorWindow.webContents.on("did-frame-finish-load", (): void => {
    if (Constants.IS_DEV_ENV) {
      errorWindow?.webContents.openDevTools();
    }
  });

  return errorWindow;
};

const showMainWindow = (): void => {
  if (!mainWindow || mainWindow.isDestroyed()) {
    createMainWindow();
    return;
  }
  if (mainWindow.isMinimized()) {
    mainWindow.restore();
  }
  mainWindow.show();
  mainWindow.focus();
};

const createTray = () => {
  if (tray && !tray.isDestroyed()) {
    return;
  }

  const resourcesBase =
    process.resourcesPath ||
    path.join(path.dirname(app.getAppPath()), "resources");
  const unpackedBase = path.join(resourcesBase, "app.asar.unpacked");

  const iconCandidates = Constants.IS_DEV_ENV
    ? [
        path.join(
          process.env.APP_ROOT!,
          "electronAssets",
          "resources",
          "icon.png",
        ),
      ]
    : [
        // Unpacked copy (asarUnpack)
        path.join(
          unpackedBase,
          "electronAssets",
          "resources",
          "icon.png",
        ),
        // extraResources copy (config.js)
        path.join(resourcesBase, "icon.png"),
        // Inside asar / app root
        path.join(
          app.getAppPath(),
          "electronAssets",
          "resources",
          "icon.png",
        ),
        path.join(resourcesBase, "resources", "icon.png"),
      ];

  const iconPath = iconCandidates.find((p) => {
    try {
      return fs.existsSync(p);
    } catch {
      return false;
    }
  });

  console.log("[Electron Tray] Icon path:", iconPath ?? "(none found)");
  trayIconPath = iconPath ?? null;

  if (!iconPath) {
    console.error(
      "[Electron Tray] No tray icon found. Checked:",
      iconCandidates,
    );
    return;
  }

  try {
    tray = new Tray(iconPath);
  } catch (error) {
    console.error("[Electron Tray] Failed to create tray:", error);
    tray = null;
    return;
  }

  const contextMenu = Menu.buildFromTemplate([
    {
      label: "Open",
      click: () => {
        showMainWindow();
      },
    },
    {
      label: "Maximize",
      click: () => {
        if (mainWindow) {
          if (mainWindow.isMaximized()) {
            mainWindow.unmaximize();
          } else {
            mainWindow.maximize();
          }
        }
      },
    },
    { type: "separator" },
    {
      label: "Keep running in tray when window closes",
      type: "checkbox",
      checked: getSettings().minimizeToTray,
      click: (menuItem) => {
        const settings = getSettings();
        settings.minimizeToTray = menuItem.checked;
        saveSettings(settings);
      },
    },
    { type: "separator" },
    {
      label: "Exit",
      click: () => {
        isQuitting = true;
        if (mainWindow) {
          exitApp(mainWindow);
        } else {
          app.quit();
        }
      },
    },
  ]);

  try {
    tray.setToolTip(Constants.APP_NAME);
    tray.setContextMenu(contextMenu);

    // Linux app indicators only support the context menu, not click events
    if (process.platform !== "linux") {
      tray.on("click", () => {
        if (mainWindow && !mainWindow.isDestroyed()) {
          if (mainWindow.isVisible()) {
            mainWindow.hide();
          } else {
            showMainWindow();
          }
        } else {
          showMainWindow();
        }
      });
    }

    tray.on("double-click", () => {
      showMainWindow();
    });
  } catch (error) {
    console.error("[Electron Tray] Failed to attach tray menu/events:", error);
  }
};

export { createMainWindow, createErrorWindow, createTray };