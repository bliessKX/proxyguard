import { useEffect, useRef, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { Dashboard } from "./Dashboard";
import type { GuardStatus, TargetActions, TargetProcess } from "./types";

// Tauri injects __TAURI_INTERNALS__ only inside the desktop window.
const IN_TAURI = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;

export default function App() {
  const [status, setStatus] = useState<GuardStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const busyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!IN_TAURI) {
      setError("这是浏览器页面，无法调用本地守护功能。请关闭浏览器标签页，使用 ProxyGuard 桌面窗口。");
      return;
    }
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
  }, []);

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
  };

  if (!status) {
    return (
      <div className="boot">
        <span className="boot-text">{error ?? "ProxyGuard 正在启动…"}</span>
      </div>
    );
  }

  return (
    <Dashboard
      status={status}
      error={error}
      busy={busy}
      onCountryChange={changeCountry}
      onCheckNow={checkNow}
      actions={actions}
    />
  );
}
