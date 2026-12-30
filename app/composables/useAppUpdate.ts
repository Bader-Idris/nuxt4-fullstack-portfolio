import { isElectron, invokeNative } from "@/utils/desktop";

const DEFAULT_RELEASE_REPO = "Bader-Idris/nuxt4-fullstack-portfolio";
const getReleaseApiUrl = (repo: string): string =>
  `https://api.github.com/repos/${repo || DEFAULT_RELEASE_REPO}/releases/latest`;
const CACHE_KEY = "portfolio:release-check";
const DISMISSED_KEY = "portfolio:release-dismissed";
const CACHE_TTL_MS = 60 * 60 * 1000;
const CHECK_INTERVAL_MS = 60 * 60 * 1000;

export interface AppRelease {
  tag: string;
  version: string;
  url: string;
  name: string;
}

interface CacheEntry {
  checkedAt: number;
  release: AppRelease | null;
}

const parseVersion = (value: string): number[] =>
  value
    .replace(/^v/i, "")
    .split(/[-+]/)[0]
    .split(".")
    .map((part) => {
      const n = Number.parseInt(part, 10);
      return Number.isFinite(n) ? n : 0;
    });

export const compareVersions = (a: string, b: string): number => {
  const pa = parseVersion(a);
  const pb = parseVersion(b);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff !== 0) return diff > 0 ? 1 : -1;
  }
  return 0;
};

const readCache = (): CacheEntry | null => {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.checkedAt !== "number") return null;
    return parsed as CacheEntry;
  } catch {
    return null;
  }
};

const writeCache = (release: AppRelease | null): void => {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ checkedAt: Date.now(), release }),
    );
  } catch {
    // Ignore storage errors.
  }
};

const readDismissed = (): string | null => {
  try {
    return localStorage.getItem(DISMISSED_KEY);
  } catch {
    return null;
  }
};

const writeDismissed = (tag: string): void => {
  try {
    localStorage.setItem(DISMISSED_KEY, tag);
  } catch {
    // Ignore storage errors.
  }
};

// Read the installed app version. Web has no installed version, so it returns null.
const getCurrentVersion = async (
  publicConfig: Record<string, any>,
): Promise<string | null> => {
  try {
    if (isElectron) {
      const version = await invokeNative("msgRequestGetVersion");
      return typeof version === "string" && version ? version : null;
    }
    if (publicConfig?.isCapacitor) {
      const { Capacitor } = await import("@capacitor/core");
      if (!Capacitor.isNativePlatform()) return null;
      const { App } = await import("@capacitor/app");
      const info = await App.getInfo();
      return info?.version || null;
    }
  } catch (error) {
    console.warn("[AppUpdate] Could not read current app version:", error);
  }
  return null;
};

const fetchLatestRelease = async (
  releaseRepo: string,
): Promise<AppRelease | null> => {
  const cached = readCache();
  if (cached && Date.now() - cached.checkedAt < CACHE_TTL_MS) {
    return cached.release;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    let response: Response;
    try {
      response = await fetch(getReleaseApiUrl(releaseRepo), {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal,
        cache: "no-store",
      });
    } finally {
      clearTimeout(timer);
    }
    if (!response.ok) {
      throw new Error(`GitHub API ${response.status}`);
    }
    const data = await response.json();
    const tag = typeof data?.tag_name === "string" ? data.tag_name : "";
    const url = typeof data?.html_url === "string" ? data.html_url : "";
    if (!tag || !url || data?.draft || data?.prerelease) {
      writeCache(null);
      return null;
    }
    const release: AppRelease = {
      tag,
      version: tag.replace(/^v/i, ""),
      url,
      name: typeof data?.name === "string" && data.name ? data.name : tag,
    };
    writeCache(release);
    return release;
  } catch (error) {
    console.warn("[AppUpdate] Release check failed:", error);
    // Fall back to the last known release so offline starts still work.
    return cached?.release ?? null;
  }
};

export const useAppUpdate = () => {
  const config = useRuntimeConfig();
  const update = ref<AppRelease | null>(null);
  const checking = ref(false);

  const isAppClient = computed(
    () => !!(isElectron || config.public.isCapacitor),
  );

  const checkForUpdate = async () => {
    if (!isAppClient.value || checking.value) return;
    checking.value = true;
    try {
      const current = await getCurrentVersion(config.public);
      if (!current) return;
      const latest = await fetchLatestRelease(
        String(config.public.releaseRepo || DEFAULT_RELEASE_REPO),
      );
      if (!latest) {
        update.value = null;
        return;
      }
      const isNewer = compareVersions(latest.version, current) > 0;
      update.value =
        isNewer && readDismissed() !== latest.tag ? latest : null;
    } finally {
      checking.value = false;
    }
  };

  const dismiss = () => {
    if (update.value) {
      writeDismissed(update.value.tag);
    }
    update.value = null;
  };

  const openRelease = async () => {
    const url = update.value?.url;
    if (!url) return;
    if (isElectron) {
      await invokeNative("msgOpenExternalLink", url);
      return;
    }
    if (config.public.isCapacitor) {
      try {
        const { Browser } = await import("@capacitor/browser");
        await Browser.open({ url });
        return;
      } catch {
        // Fall back to the system browser below.
      }
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (import.meta.client) {
    let lastCheck = 0;
    const runCheck = () => {
      lastCheck = Date.now();
      void checkForUpdate();
    };
    const onVisible = () => {
      if (
        document.visibilityState === "visible" &&
        Date.now() - lastCheck > CHECK_INTERVAL_MS
      ) {
        runCheck();
      }
    };

    onMounted(async () => {
      await nextTick();
      runCheck();
      document.addEventListener("visibilitychange", onVisible);
      window.addEventListener("focus", onVisible);
    });

    onBeforeUnmount(() => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    });
  }

  return {
    update,
    checking,
    checkForUpdate,
    dismiss,
    openRelease,
  };
};
