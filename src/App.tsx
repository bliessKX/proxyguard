import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getVersion } from "@tauri-apps/api/app";
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { check } from "@tauri-apps/plugin-updater";
import { Dashboard } from "./Dashboard";
import { localizeBackend, makeTranslator, type Lang } from "./i18n";
import type { GuardStatus, TargetActions, TargetProcess, UpdateView } from "./types";

// Tauri injects __TAURI_INTERNALS__ only inside the desktop window.
const IN_TAURI = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
const LANG_KEY = "proxyguard.lang";
const AUTO_UPDATE_KEY = "proxyguard.autoUpdate";

function readLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === "en" ? "en" : "zh";
  } catch {
    return "zh";
  }
}

function readAutoUpdate(): boolean {
  try {
    return localStorage.getItem(AUTO_UPDATE_KEY) === "1";
  } catch {
    return false;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readLang);
  const [autoUpdate, setAutoUpdate] = useState<boolean>(readAutoUpdate);
  const t = useMemo(() => makeTranslator(lang), [lang]);
  const [status, setStatus] = useState<GuardStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const busyTimerRef = useRef<number | null>(null);
  const [appVersion, setAppVersion] = useState("0.5.2");
  const [update, setUpdate] = useState<UpdateView>({ phase: "idle" });
  const updateRef = useRef<Awaited<ReturnType<typeof check>> | null>(null);
  const autoUpdateRef = useRef(autoUpdate);

  useEffect(() => {
    autoUpdateRef.current = autoUpdate;
    try {
      localStorage.setItem(AUTO_UPDATE_KEY, autoUpdate ? "1" : "0");
    } catch {
      // Storage may be unavailable in a restricted webview; the toggle still works for this session.
    }
  }, [autoUpdate]);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage failures.
    }
  }, [lang]);

  const installUpdate = useCallback(async () => {
    const found = updateRef.current;
    if (!found) return;
    setUpdate((prev) => ({ ...prev, phase: "downloading", progress: 0 }));
    let downloaded = 0;
    let total = 0;
    try {
      await found.downloadAndInstall(
        (event) => {
          if (event.event === "Started") {
            total = event.data.contentLength ?? 0;
          } else if (event.event === "Progress") {
            downloaded += event.data.chunkLength;
            const progress = total ? Math.min(100, Math.round((downloaded / total) * 100)) : undefined;
            setUpdate((prev) => ({ ...prev, phase: "downloading", progress }));
          } else {
            setUpdate((prev) => ({ ...prev, phase: "installing" }));
          }
        },
        { restartAfterInstall: true },
      );
      setUpdate((prev) => ({ ...prev, phase: "done" }));
    } catch (e) {
      setUpdate((prev) => ({ ...prev, phase: "error", message: String(e) }));
    }
  }, []);

  const checkForUpdate = useCallback(async (manual: boolean) => {
    if (!IN_TAURI) return;
    if (manual) setUpdate({ phase: "checking" });
    try {
      if (updateRef.current) {
        await updateRef.current.close();
        updateRef.current = null;
      }
      const found = await check({ timeout: 10000 });
      if (!found) {
        setUpdate(manual ? { phase: "current" } : { phase: "idle" });
        return;
      }
      updateRef.current = found;
      setUpdate({
        phase: "available",
        version: found.version,
        notes: found.body,
        date: found.date,
      });
      if (autoUpdateRef.current) void installUpdate();
    } catch (e) {
      // Startup check is best-effort: a failed network check must not raise an alarm.
      if (manual) setUpdate({ phase: "error", message: String(e) });
      else setUpdate({ phase: "idle" });
    }
  }, [installUpdate]);

  useEffect(() => {
    if (!IN_TAURI) {
      setError(t("browserOnly"));
      return;
    }
    getVersion().then(setAppVersion).catch(() => {});
    void checkForUpdate(false);
    let cancelled = false;
    let unlisten: (() => void) | undefined;
    listen<GuardStatus>("guard-status", (e) => {
      setStatus(e.payload);
      if (busyTimerRef.current !== null) {
        window.clearTimeout(busyTimerRef.current);
        busyTimerRef.current = null;
      }
      setBusy(false);
    })
      .then((fn) => {
        if (cancelled) fn();
        else unlisten = fn;
      })
      .catch((e) => setError(String(e)));
    invoke<GuardStatus>("get_status")
      .then((s) => {
        if (!cancelled) setStatus(s);
      })
      .catch((e) => setError(String(e)));
    return () => {
      cancelled = true;
      unlisten?.();
      if (busyTimerRef.current !== null) {
        window.clearTimeout(busyTimerRef.current);
        busyTimerRef.current = null;
      }
    };
    // Language changes must not re-register listeners; t is used only for the browser-only notice.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkForUpdate]);

  const localizedStatus = useMemo<GuardStatus | null>(() => {
    if (!status) return null;
    return {
      ...status,
      message: localizeBackend(status.message, lang) ?? status.message,
      blockError: localizeBackend(status.blockError, lang) ?? status.blockError,
      logs: status.logs.map((log) => ({ ...log, message: localizeBackend(log.message, lang) ?? log.message })),
    };
  }, [status, lang]);

  const localizedError = error ? localizeBackend(error, lang) ?? error : null;

  async function changeCountry(code: string) {
    setError(null);
    try {
      setStatus(await invoke<GuardStatus>("set_allowed_country", { code }));
    } catch (e) {
      setError(String(e));
    }
  }

  async function checkNow() {
    setError(null);
    setBusy(true);
    if (busyTimerRef.current !== null) {
      window.clearTimeout(busyTimerRef.current);
    }
    busyTimerRef.current = window.setTimeout(() => {
      busyTimerRef.current = null;
      setBusy(false);
    }, 10000);
    try {
      await invoke("check_now");
    } catch (e) {
      if (busyTimerRef.current !== null) {
        window.clearTimeout(busyTimerRef.current);
        busyTimerRef.current = null;
      }
      setBusy(false);
      setError(String(e));
    }
  }

  // Runs a command that returns a fresh status; failures show in the notice bar.
  async function act(command: string, args: Record<string, unknown>): Promise<boolean> {
    setError(null);
    try {
      setStatus(await invoke<GuardStatus>(command, args));
      return true;
    } catch (e) {
      setError(String(e));
      return false;
    }
  }

  const actions: TargetActions = {
    pickFile: async () => {
      setError(null);
      try {
        return await invoke<string | null>("pick_file");
      } catch (e) {
        setError(String(e));
        return null;
      }
    },
    listProcesses: async () => {
      setError(null);
      try {
        return await invoke<TargetProcess[]>("list_processes");
      } catch (e) {
        setError(String(e));
        return null;
      }
    },
    add: (path, guard, spoof) => act("add_target", { path, guard, spoof }),
    remove: async (path) => {
      await act("remove_target", { path });
    },
    setFlags: async (path, guard, spoof) => {
      await act("set_target_flags", { path, guard, spoof });
    },
    launch: async (path) => {
      await act("launch_target", { path });
    },
    forgetLaunch: async (path) => {
      await act("forget_launch", { path });
    },
  };

  if (!localizedStatus) {
    return (
      <div className="boot">
        <span className="boot-text">{localizedError ?? t("boot")}</span>
      </div>
    );
  }

  return (
    <Dashboard
      status={localizedStatus}
      error={localizedError}
      busy={busy}
      appVersion={appVersion}
      update={update}
      lang={lang}
      t={t}
      autoUpdate={autoUpdate}
      onAutoUpdateChange={setAutoUpdate}
      onLangChange={setLang}
      onCheckUpdate={() => void checkForUpdate(true)}
      onInstallUpdate={() => void installUpdate()}
      onCountryChange={changeCountry}
      onCheckNow={checkNow}
      actions={actions}
    />
  );
}
