import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { COUNTRY_NAMES, localizeBackend, type Lang, type Translate } from "./i18n";
import type { GuardState, GuardStatus, LogEntry, TargetActions, TargetProcess, TargetRow, UpdateView } from "./types";

const COUNTRY_CODES = Object.keys(COUNTRY_NAMES);

type Props = {
  status: GuardStatus;
  error: string | null;
  busy: boolean;
  appVersion: string;
  update: UpdateView;
  lang: Lang;
  t: Translate;
  autoUpdate: boolean;
  onAutoUpdateChange: (enabled: boolean) => void;
  onLangChange: (lang: Lang) => void;
  onCheckUpdate: () => void;
  onInstallUpdate: () => void;
  onCountryChange: (code: string) => void;
  onCheckNow: () => void;
  actions: TargetActions;
};

function clock(secs: number, lang: Lang): string {
  return secs ? new Date(secs * 1000).toLocaleTimeString(lang === "zh" ? "zh-CN" : "en-US", { hour12: false }) : "—";
}

function countryName(code: string, lang: Lang): string {
  return COUNTRY_NAMES[code]?.[lang === "zh" ? 0 : 1] ?? code;
}

function headlineFor(status: GuardStatus, displayState: GuardState, t: Translate): string {
  if (displayState === "starting") return t("headlineStarting");
  if (!status.blocked && status.blockError && (displayState === "blocked" || displayState === "unknown")) {
    return displayState === "blocked" ? t("headlineBlockFailed") : t("headlineUnknownBlockFailed");
  }
  switch (displayState) {
    case "protected": return t("headlineProtected");
    case "blocked": return t("headlineBlocked");
    case "unknown": return t("headlineUnknown");
  }
}

// 60 ticks around the dial; every fifth tick is a major mark.
const TICKS = Array.from({ length: 60 }, (_, i) => {
  const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
  const major = i % 5 === 0;
  const inner = major ? 82 : 91;
  const outer = 100;
  const c = 110;
  return {
    i,
    major,
    x1: c + inner * Math.cos(angle),
    y1: c + inner * Math.sin(angle),
    x2: c + outer * Math.cos(angle),
    y2: c + outer * Math.sin(angle),
  };
});

function Dial({ state, t }: { state: GuardState; t: Translate }) {
  const words: Record<GuardState, string> = {
    starting: t("wordStarting"),
    protected: t("wordProtected"),
    blocked: t("wordBlocked"),
    unknown: t("wordUnknown"),
  };
  return (
    <div className="dial" data-state={state} aria-hidden="true">
      <svg viewBox="0 0 220 220">
        <circle className="dial-track" cx="110" cy="110" r="66" />
        {TICKS.map((tick) => (
          <line
            key={tick.i}
            className={tick.major ? "tick major" : "tick"}
            style={{ "--i": tick.i } as CSSProperties}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
          />
        ))}
      </svg>
      <span className="dial-word">{words[state]}</span>
    </div>
  );
}

function Hero({ status, displayState, onCountryChange, lang, t }: Pick<Props, "status" | "lang" | "onCountryChange" | "t"> & { displayState: GuardState }) {
  const countryLabel = status.country
    ? lang === "zh"
      ? `${status.country}（${status.countryCode ?? "—"}）`
      : `${status.country} (${status.countryCode ?? "—"})`
    : "—";
  const codes = COUNTRY_CODES.includes(status.allowedCountry)
    ? COUNTRY_CODES
    : [...COUNTRY_CODES, status.allowedCountry];

  return (
    <section className="hero" data-state={displayState} aria-live="polite">
      <Dial state={displayState} t={t} />
      <div className="hero-body">
        <h2 className="hero-title">{headlineFor(status, displayState, t)}</h2>
        <p className="hero-message">{displayState === "starting" ? t("checkingEgress") : status.message}</p>
        {status.blockError && <p className="block-error">{status.blockError}</p>}
        <dl className="facts">
          <div>
            <dt>{t("egressIp")}</dt>
            <dd className="mono">{status.publicIp ?? "—"}</dd>
          </div>
          <div>
            <dt>{t("egressCountry")}</dt>
            <dd>{countryLabel}</dd>
          </div>
          <div>
            <dt>{t("allowedCountry")}</dt>
            <dd>
              <select
                className="select"
                value={status.allowedCountry}
                onChange={(e) => onCountryChange(e.target.value)}
              >
                {codes.map((code) => (
                  <option key={code} value={code}>
                    {lang === "zh" ? `${countryName(code, lang)}（${code}）` : `${countryName(code, lang)} (${code})`}
                  </option>
                ))}
              </select>
            </dd>
          </div>
          <div>
            <dt>{t("checkRhythm")}</dt>
            <dd>
              {t("everySecondsAgo", {
                n: status.intervalSeconds,
                time: clock(status.checkedAt, lang),
              })}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function SpoofStrip({ status, t }: { status: GuardStatus; t: Translate }) {
  const { spoofReady, spoofTimezone, stableStreak, stableNeeded } = status;
  let tone = "wait";
  let text: string;
  if (spoofReady && spoofTimezone) {
    tone = "ok";
    text = t("spoofReady", { tz: spoofTimezone });
  } else if (status.state === "protected") {
    text = t("spoofWaiting", { n: Math.min(stableStreak, stableNeeded), total: stableNeeded });
  } else {
    tone = "off";
    text = t("spoofOff");
  }
  return (
    <div className="spoof-strip" data-tone={tone}>
      <span className="rule-dot" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}

function TargetItem({
  row,
  status,
  actions,
  t,
}: {
  row: TargetRow;
  status: GuardStatus;
  actions: TargetActions;
  t: Translate;
}) {
  const launch = status.launches.find((l) => l.path.toLowerCase() === row.path.toLowerCase());
  const stale =
    !!launch &&
    row.running &&
    (!status.spoofTimezone || launch.timezone !== status.spoofTimezone);
  const canLaunch = row.spoof && status.spoofReady;
  return (
    <li>
      <div className="target-line">
        <b>{row.name}</b>
        <span className="tags">
          {row.builtin && <span className="tag">{t("builtin")}</span>}
          {row.running && <span className="tag tag-live">{t("running")}</span>}
          {launch && !stale && (
            <button
              className="tag tag-live tag-action"
              type="button"
              title={t("forgetLaunch", { tz: launch.timezone })}
              onClick={() => actions.forgetLaunch(row.path)}
            >
              {t("launchedWith", { tz: launch.timezone })} <span aria-hidden="true">×</span>
            </button>
          )}
          {stale && <span className="tag tag-warn">{t("staleLaunch")}</span>}
        </span>
      </div>
      <span className="path mono" title={row.path}>{row.path}</span>
      <div className="target-ctl">
        {row.builtin ? (
          <span className="muted">{t("firewallAlways")}</span>
        ) : (
          <>
            <label className="check">
              <input
                type="checkbox"
                checked={row.guard}
                onChange={(e) => actions.setFlags(row.path, e.target.checked, row.spoof)}
              />
              {t("blockOnDrop")}
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={row.spoof}
                onChange={(e) => actions.setFlags(row.path, row.guard, e.target.checked)}
              />
              {t("spoofLaunch")}
            </label>
          </>
        )}
        <span className="ctl-gap" />
        <button
          className={launch ? "btn btn-small btn-quiet" : "btn btn-small"}
          type="button"
          disabled={!launch && !canLaunch}
          title={launch ? t("forgetLaunch", { tz: launch.timezone }) : canLaunch ? "" : t("launchNeedSpoof")}
          onClick={() => (launch ? actions.forgetLaunch(row.path) : actions.launch(row.path))}
        >
          {launch
            ? t("cancelLaunch")
            : status.spoofTimezone
              ? t("launchWith", { tz: status.spoofTimezone })
              : t("launchPlain")}
        </button>
        {!row.builtin && (
          <button className="btn btn-small btn-quiet" type="button" onClick={() => actions.remove(row.path)}>
            {t("remove")}
          </button>
        )}
      </div>
    </li>
  );
}

function AddTarget({ status, actions, t }: { status: GuardStatus; actions: TargetActions; t: Translate }) {
  const [path, setPath] = useState("");
  const [guard, setGuard] = useState(true);
  const [spoof, setSpoof] = useState(true);
  const [procs, setProcs] = useState<TargetProcess[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [picking, setPicking] = useState(false);
  const [filter, setFilter] = useState("");

  async function browse() {
    if (picking) return;
    setPicking(true);
    try {
      const picked = await actions.pickFile();
      if (picked) setPath(picked);
    } finally {
      setPicking(false);
    }
  }

  async function submit() {
    if (await actions.add(path, guard, spoof)) setPath("");
  }

  async function toggleProcs() {
    if (procs) {
      setProcs(null);
      return;
    }
    setLoading(true);
    try {
      const list = await actions.listProcesses();
      if (list !== null) setProcs(list);
    } finally {
      setLoading(false);
    }
  }

  const registered = new Set(status.targets.map((item) => item.path.toLowerCase()));
  const query = filter.trim().toLowerCase();
  const shown = (procs ?? []).filter(
    (p) => !registered.has(p.path.toLowerCase()) && (!query || `${p.name} ${p.path}`.toLowerCase().includes(query)),
  );

  return (
    <div className="add-target">
      <div className="add-row">
        <input
          className="input mono"
          value={path}
          placeholder={t("pathPlaceholder")}
          spellCheck={false}
          onChange={(e) => setPath(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />
        <button className="btn" type="button" onClick={browse} disabled={picking}>
          {picking ? t("browsing") : t("browse")}
        </button>
        <button className="btn btn-primary" type="button" onClick={submit} disabled={!path.trim()}>
          {t("add")}
        </button>
      </div>
      <div className="add-row add-opts">
        <label className="check">
          <input type="checkbox" checked={guard} onChange={(e) => setGuard(e.target.checked)} />
          {t("blockOnDrop")}
        </label>
        <label className="check">
          <input type="checkbox" checked={spoof} onChange={(e) => setSpoof(e.target.checked)} />
          {t("spoofLaunch")}
        </label>
        <span className="ctl-gap" />
        <button className="btn btn-small" type="button" onClick={toggleProcs} disabled={loading}>
          {loading ? t("loadingProcesses") : procs ? t("hideProcesses") : t("showProcesses")}
        </button>
      </div>

      {procs && (
        <div className="proc-pick">
          <input
            className="input"
            value={filter}
            placeholder={t("filterProcesses")}
            onChange={(e) => setFilter(e.target.value)}
          />
          {shown.length === 0 ? (
            <p className="empty">{t("noProcesses")}</p>
          ) : (
            <ul className="proc-list">
              {shown.slice(0, 60).map((p) => (
                <li key={p.path}>
                  <button type="button" className="proc-item" onClick={() => setPath(p.path)} title={p.path}>
                    <b>{p.name}</b>
                    <span className="path mono">{p.path}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function Targets({ status, actions, t }: { status: GuardStatus; actions: TargetActions; t: Translate }) {
  const rows = status.targets;
  const guarded = rows.filter((row) => row.guard).length;
  const blockFailed = !status.blocked && !!status.blockError && (status.state === "blocked" || status.state === "unknown");
  const tone = status.blocked || blockFailed || !!status.blockError ? "block" : guarded > 0 ? "ok" : "idle";
  const toneText = status.blocked
    ? t("rulesActive")
    : blockFailed
      ? t("rulesNotActive")
      : status.blockError
        ? t("rulesAbnormal")
        : guarded > 0
          ? t("notBlocked")
          : t("noTargets");

  return (
    <section className="panel" aria-labelledby="targets-title">
      <div className="panel-head">
        <h3 id="targets-title" className="panel-title">{t("targets")}</h3>
        <span className="muted">{t("targetsHint")}</span>
      </div>

      <SpoofStrip status={status} t={t} />

      {rows.length === 0 ? (
        <p className="empty">{t("targetsEmpty")}</p>
      ) : (
        <ul className="targets">
          {rows.map((row) => (
            <TargetItem key={row.path} row={row} status={status} actions={actions} t={t} />
          ))}
        </ul>
      )}

      <div className="rule-line" data-tone={tone}>
        <span className="rule-dot" aria-hidden="true" />
        <span>{toneText}</span>
        <span className="muted">{t("blockSummary", { n: guarded, total: rows.length })}</span>
      </div>

      <AddTarget status={status} actions={actions} t={t} />
    </section>
  );
}

function Events({ logs, lang, t }: { logs: LogEntry[]; lang: Lang; t: Translate }) {
  return (
    <section className="panel" aria-labelledby="events-title">
      <div className="panel-head">
        <h3 id="events-title" className="panel-title">{t("events")}</h3>
        <span className="muted">{t("last30")}</span>
      </div>
      {logs.length === 0 ? (
        <p className="empty">{t("eventsEmpty")}</p>
      ) : (
        <ol className="events">
          {logs.slice(0, 30).map((log, i) => (
            <li key={`${log.time}-${i}`} className={`ev ev-${log.level}`}>
              <time className="mono">{clock(log.time, lang)}</time>
              <span className="ev-msg">{log.message}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function UpdateStrip({
  update,
  onCheckUpdate,
  onInstallUpdate,
  lang,
  t,
  autoUpdate,
}: Pick<Props, "update" | "onCheckUpdate" | "onInstallUpdate" | "lang" | "t" | "autoUpdate">) {
  if (update.phase === "idle") return null;

  let tone: "info" | "ok" | "warn" | "error" = "info";
  let text: string;
  let action: { label: string; onClick: () => void } | null = null;

  switch (update.phase) {
    case "checking":
      text = t("updateChecking");
      break;
    case "current":
      tone = "ok";
      text = t("updateCurrent");
      break;
    case "available":
      tone = "ok";
      text = autoUpdate
        ? t("updateAvailableAuto", { version: update.version ?? "" })
        : t("updateAvailable", { version: update.version ?? "" });
      if (!autoUpdate) action = { label: t("updateInstalling"), onClick: onInstallUpdate };
      break;
    case "downloading":
      text = t("updateDownloading", { n: update.progress ?? 0 });
      break;
    case "installing":
      text = t("updateInstallingPhase");
      break;
    case "done":
      tone = "ok";
      text = t("updateDone");
      break;
    case "error":
      tone = "error";
      text = t("updateError", {
        message: localizeBackend(update.message, lang) ?? t("updateUnknownError"),
      });
      action = { label: t("updateRetry"), onClick: onCheckUpdate };
      break;
  }

  return (
    <div className="update-strip" data-tone={tone} aria-live="polite">
      <span>{text}</span>
      {update.phase === "available" && update.notes && <span className="update-notes">{update.notes}</span>}
      {action && (
        <button className="btn btn-small" type="button" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}

function SettingsDialog({
  lang,
  t,
  autoUpdate,
  onAutoUpdateChange,
  onLangChange,
  onClose,
  appVersion,
  update,
  onCheckUpdate,
  onInstallUpdate,
}: Pick<Props, "lang" | "t" | "autoUpdate" | "onAutoUpdateChange" | "onLangChange" | "appVersion" | "update" | "onCheckUpdate" | "onInstallUpdate"> & {
  onClose: () => void;
}) {
  const updateBusy = update.phase === "checking" || update.phase === "downloading" || update.phase === "installing";

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <div className="modal-head">
          <h3 id="settings-title" className="panel-title">{t("settingsTitle")}</h3>
          <button className="btn btn-small btn-quiet" type="button" onClick={onClose} aria-label={t("settingsClose")}>
            ✕
          </button>
        </div>

        <section className="setting-section">
          <h4>{t("interfaceLanguage")}</h4>
          <div className="setting-row">
            <select
              id="setting-lang"
              className="select"
              value={lang}
              onChange={(e) => onLangChange(e.target.value as Lang)}
            >
              <option value="zh">{t("chinese")}</option>
              <option value="en">{t("english")}</option>
            </select>
          </div>
          <p className="setting-hint">{t("languageHint")}</p>
        </section>

        <section className="setting-section">
          <h4>{t("autoUpdate")}</h4>
          <label className="check setting-check">
            <input
              type="checkbox"
              checked={autoUpdate}
              onChange={(e) => onAutoUpdateChange(e.target.checked)}
            />
            {t("autoUpdateLabel")}
          </label>
          <p className="setting-hint">{t("autoUpdateHint")}</p>
        </section>

        <section className="setting-section">
          <h4>{t("updateSection")}</h4>
          <p className="setting-hint">{t("updateSectionHint")}</p>
          <div className="setting-row">
            <span>{t("currentVersion")}</span>
            <span className="mono">v{appVersion}</span>
          </div>
          <div className="setting-row">
            <button className="btn btn-small" type="button" onClick={onCheckUpdate} disabled={updateBusy}>
              {update.phase === "checking" ? t("checking") : t("checkButton")}
            </button>
          </div>
          <UpdateStrip
            update={update}
            onCheckUpdate={onCheckUpdate}
            onInstallUpdate={onInstallUpdate}
            lang={lang}
            t={t}
            autoUpdate={autoUpdate}
          />
        </section>

        <div className="modal-foot">
          <button className="btn" type="button" onClick={onClose}>{t("settingsClose")}</button>
        </div>
      </div>
    </div>
  );
}

export function Dashboard({
  status, error, busy, appVersion, update, lang, t, autoUpdate, onAutoUpdateChange, onLangChange,
  onCheckUpdate, onInstallUpdate, onCountryChange, onCheckNow, actions,
}: Props) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const updateBusy = update.phase === "checking" || update.phase === "downloading" || update.phase === "installing";
  const displayState: GuardState = status.checking || busy ? "starting" : status.state;

  return (
    <div className="app" data-state={displayState}>
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">ProxyGuard</span>
          <span className="brand-ver mono">v{appVersion}</span>
        </div>
        <div className="top-actions">
          <button
            className="btn btn-small"
            type="button"
            onClick={() => setSettingsOpen(true)}
            disabled={updateBusy}
            title={t("settings")}
          >
            ⚙ {t("settings")}
          </button>
          <button className="btn" type="button" onClick={onCheckNow} disabled={busy}>
            {busy ? t("checkingNow") : t("checkNow")}
          </button>
        </div>
      </header>

      <UpdateStrip
        update={update}
        onCheckUpdate={onCheckUpdate}
        onInstallUpdate={onInstallUpdate}
        lang={lang}
        t={t}
        autoUpdate={autoUpdate}
      />
      {error && <p className="notice" role="alert">{error}</p>}

      <Hero status={status} displayState={displayState} onCountryChange={onCountryChange} lang={lang} t={t} />

      <div className="stack">
        <Targets status={status} actions={actions} t={t} />
        <Events logs={status.logs} lang={lang} t={t} />
      </div>

      <footer className="foot">{t("footerText")}</footer>

      {settingsOpen && (
        <SettingsDialog
          lang={lang}
          t={t}
          autoUpdate={autoUpdate}
          onAutoUpdateChange={onAutoUpdateChange}
          onLangChange={onLangChange}
          onClose={() => setSettingsOpen(false)}
          appVersion={appVersion}
          update={update}
          onCheckUpdate={onCheckUpdate}
          onInstallUpdate={onInstallUpdate}
        />
      )}
    </div>
  );
}
