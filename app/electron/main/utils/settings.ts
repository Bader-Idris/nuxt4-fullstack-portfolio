import { app } from "electron";
import fs from "node:fs";
import path from "node:path";

export interface AppSettings {
  /** Keep the app running in the tray when the window is closed. */
  minimizeToTray: boolean;
  /** True after the user got the one-time "still running in tray" message. */
  trayHintShown: boolean;
}

const DEFAULT_SETTINGS: AppSettings = {
  minimizeToTray: true,
  trayHintShown: false,
};

let cachedSettings: AppSettings | null = null;

const getSettingsPath = (): string =>
  path.join(app.getPath("userData"), "settings.json");

export function getSettings(): AppSettings {
  if (cachedSettings) {
    return cachedSettings;
  }

  try {
    const raw = fs.readFileSync(getSettingsPath(), "utf8");
    const parsed = JSON.parse(raw);
    cachedSettings = {
      minimizeToTray:
        typeof parsed?.minimizeToTray === "boolean"
          ? parsed.minimizeToTray
          : DEFAULT_SETTINGS.minimizeToTray,
      trayHintShown:
        typeof parsed?.trayHintShown === "boolean"
          ? parsed.trayHintShown
          : DEFAULT_SETTINGS.trayHintShown,
    };
  } catch {
    cachedSettings = { ...DEFAULT_SETTINGS };
  }

  return cachedSettings;
}

export function saveSettings(settings: AppSettings): void {
  cachedSettings = { ...settings };
  try {
    const settingsPath = getSettingsPath();
    fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
    fs.writeFileSync(settingsPath, JSON.stringify(cachedSettings, null, 2), "utf8");
  } catch (error) {
    console.error("[Electron Main] Failed to save settings:", error);
  }
}
