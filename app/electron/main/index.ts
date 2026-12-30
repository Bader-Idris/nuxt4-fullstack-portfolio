/**
 * CRITICAL: This file MUST NOT use top-level 'import' statements for 'electron'
 * to avoid bundler hoisting that would initialize Electron before our sandbox fix.
 */

// @ts-ignore
if (process.platform === "linux") {
  // --- CRITICAL LINUX SANDBOX FIX ---
  // We use require to ensure this runs BEFORE any imports are hoisted/initialized.
  const { app: electronApp } = require("electron");
  electronApp.commandLine.appendSwitch("no-sandbox");
  electronApp.commandLine.appendSwitch("disable-setuid-sandbox");
  electronApp.commandLine.appendSwitch("disable-gpu-sandbox");
  electronApp.commandLine.appendSwitch("disable-dev-shm-usage");
  
  // Set environment variable as an extra layer of defense
  process.env.ELECTRON_DISABLE_SANDBOX = "1";

  // Electron 45 starts the browser process on Wayland in a Wayland session.
  // app.commandLine.appendSwitch("ozone-platform", "x11") is too late for the
  // browser process: the browser stays on Wayland while child processes get
  // X11. Wayland + Vulkan then fails and the window is blank or missing.
  // The switch only works as a real process argument, so start again with it.
  // A user can still force Wayland with --ozone-platform=wayland or
  // ELECTRON_OZONE_PLATFORM_HINT=wayland.
  const hasOzoneArg = process.argv.some((arg) =>
    arg.startsWith("--ozone-platform"),
  );
  const isWaylandSession = !!(
    process.env.WAYLAND_DISPLAY ||
    process.env.XDG_SESSION_TYPE === "wayland"
  );
  const forceX11 =
    !hasOzoneArg &&
    process.env.ELECTRON_OZONE_PLATFORM_HINT !== "wayland" &&
    !process.env.PORTFOLIO_X11_RELAUNCHED &&
    isWaylandSession &&
    !!process.env.DISPLAY;

  // Find the original AppImage file. When the app runs from an AppImage, the
  // executable path is a temporary FUSE mount. That mount is removed on exit,
  // so a relaunch must start the AppImage file itself. Some AppImage runtimes
  // do not set APPIMAGE; read the path from the runtime process instead.
  const findAppImagePath = (): string | null => {
    if (process.env.APPIMAGE) {
      return process.env.APPIMAGE;
    }
    const fs = require("node:fs");
    const path = require("node:path");
    const mountPoint = path.dirname(process.resourcesPath || "");
    if (!mountPoint.startsWith("/tmp/.mount_")) {
      return null;
    }
    try {
      const escapedMount = mountPoint.replace(/ /g, "\\040");
      const mountInfo = fs.readFileSync("/proc/self/mountinfo", "utf8");
      const line = mountInfo
        .split("\n")
        .find((item: string) => item.includes(` ${escapedMount} `));
      if (!line) return null;
      // The mount source looks like: - fuse.<AppImage file name> <name> ro,...
      const source = (line.split(" - ")[1] || "").split(" ")[0] || "";
      if (!source.startsWith("fuse.")) return null;
      const fileName = source.slice("fuse.".length);
      // The AppImage runtime process keeps the AppImage file as its executable.
      for (const entry of fs.readdirSync("/proc")) {
        if (!/^\d+$/.test(entry)) continue;
        try {
          const exe = fs.readlinkSync(`/proc/${entry}/exe`);
          if (exe.endsWith(`/${fileName}`)) {
            return exe;
          }
        } catch {
          // Ignore processes we cannot read.
        }
      }
    } catch {
      // Ignore /proc read failures.
    }
    return null;
  };

  if (forceX11) {
    const appImagePath = findAppImagePath();
    const execPath = appImagePath || process.execPath;
    // Never relaunch into a temporary mount or extraction folder. It is
    // removed when this process exits, so the new process would never start.
    const execPathIsTemporary =
      execPath.includes("/.mount_") || execPath.includes("/appimage_extracted_");

    if (!execPathIsTemporary) {
      console.log("[Electron Main] Wayland session detected, restarting on X11");
      // app.relaunch() does not start an AppImage file reliably, so start the
      // new process directly and keep the terminal output connected.
      const { spawn } = require("node:child_process");
      const child = spawn(
        execPath,
        [...process.argv.slice(1), "--ozone-platform=x11"],
        {
          detached: true,
          stdio: "inherit",
          env: { ...process.env, PORTFOLIO_X11_RELAUNCHED: "1" },
        },
      );
      child.on("error", (error: unknown) => {
        console.error("[Electron Main] Failed to restart on X11:", error);
      });
      child.unref();
      electronApp.exit(0);
    } else {
      // Cannot restart (for example --appimage-extract-and-run). Keep running
      // on Wayland, where the window may not show correctly with Vulkan.
      console.warn("[Electron Main] Cannot restart on X11, staying on Wayland");
    }
  }
}

// Use require for everything to prevent hoisting issues
const { app, BrowserWindow } = require("electron");
const path = require("node:path");

// Function to start the app logic
async function startApp() {
  // We use dynamic import for our runner to keep index.ts clean and hoisting-free
  const { createMainWindow } = await import("./MainRunner");

  // Deep debugging: Enable logging for all actions and pipe renderer console to terminal
  app.commandLine.appendSwitch("enable-logging");
  app.commandLine.appendSwitch("v", "1"); // Verbose logging level 1

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
      app.quit();
    }
  });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });

  await createMainWindow();
}


// The built directory structure
//
// ├─┬ dist-electron
// │ ├─┬ main
// │ │ └── index.js
// │ └─┬ preload
// │   └── index.js
// ├─┬ .output
// │ └─┬ public
// │   └── index.html


// Initial environment setup for use in other modules
process.env.APP_ROOT = path.join(__dirname, "../..");
const RENDERER_DIST = path.join(process.env.APP_ROOT, ".output/public");

process.env.VITE_PUBLIC = process.env.VITE_DEV_SERVER_URL
  ? path.join(process.env.APP_ROOT, "public")
  : RENDERER_DIST;

// Bootstrap
app.whenReady().then(startApp);
