export type Lang = "zh" | "en";

/** UI strings. Tuple order: [简体中文, English]. */
const DICT = {
  boot: ["ProxyGuard 正在启动…", "Starting ProxyGuard…"],
  browserOnly: [
    "这是浏览器页面，无法调用本地守护功能。请关闭浏览器标签页，使用 ProxyGuard 桌面窗口。",
    "This is a browser page and cannot access the local guard. Close this tab and use the ProxyGuard desktop window.",
  ],

  settings: ["设置", "Settings"],
  settingsTitle: ["软件设置", "Application settings"],
  settingsClose: ["关闭", "Close"],
  interfaceLanguage: ["界面语言", "Interface language"],
  languageHint: ["切换后立即生效，并记住你的选择。", "Applies immediately and is remembered."],
  chinese: ["中文", "Chinese"],
  english: ["英文", "English"],
  autoUpdate: ["自动更新", "Automatic updates"],
  autoUpdateLabel: ["发现新版本时自动安装", "Install new versions automatically"],
  autoUpdateHint: [
    "开启后启动时自动下载并安装更新；关闭时只提示，由你手动更新。",
    "When enabled, updates are downloaded and installed on startup. When disabled, you are only notified.",
  ],
  updateSection: ["检查更新", "Check for updates"],
  updateSectionHint: ["从 GitHub Releases 检查签名更新。", "Check signed updates from GitHub Releases."],
  currentVersion: ["当前版本", "Current version"],
  checkButton: ["检查更新", "Check for updates"],
  checking: ["检查中…", "Checking…"],
  checkNow: ["立即检测", "Check egress now"],
  checkingNow: ["检测中…", "Checking…"],
  checkingEgress: ["正在检测出口国家，请稍候…", "Checking the egress country, please wait…"],

  headlineStarting: ["正在确认出口国家", "Confirming egress country"],
  headlineProtected: ["出口在允许范围内", "Egress is in the allowed range"],
  headlineBlocked: ["VPN 已断开，目标程序已断网", "VPN is down — target programs are blocked"],
  headlineUnknown: ["无法确认出口国家，已先行断网", "Egress country unconfirmed — targets blocked"],
  headlineBlockFailed: ["VPN 已断开，但阻断规则未生效", "VPN is down, but block rules are not active"],
  headlineUnknownBlockFailed: ["无法确认出口国家，且阻断规则未生效", "Egress unconfirmed and block rules are not active"],
  wordStarting: ["检测中", "CHECKING"],
  wordProtected: ["放行", "ALLOWED"],
  wordBlocked: ["断网", "BLOCKED"],
  wordUnknown: ["待确认", "UNKNOWN"],
  egressIp: ["出口 IP", "Egress IP"],
  egressCountry: ["出口国家", "Egress country"],
  allowedCountry: ["允许的出口国家", "Allowed egress country"],
  checkRhythm: ["检测节奏", "Check interval"],
  everySecondsAgo: ["每 {n} 秒 · 上次 {time}", "Every {n}s · last {time}"],
  unknown: ["未知", "Unknown"],

  spoofReady: ["时区伪装就绪：目标程序将以 {tz} 启动，与出口 IP 一致", "Timezone spoof ready: targets start as {tz}, matching the egress IP"],
  spoofWaiting: ["等待出口稳定 {n}/{total}：同一 IP 连续检测通过后才允许带时区启动", "Waiting for stable egress {n}/{total}: the same IP must pass consecutive checks before timezone launch"],
  spoofOff: ["出口不在允许范围或无法确认，暂不允许带时区启动", "Egress is not allowed or cannot be confirmed; timezone launch is disabled"],

  builtin: ["内置", "Built-in"],
  running: ["运行中", "Running"],
  launchedWith: ["已用 {tz} 启动", "Started as {tz}"],
  forgetLaunch: ["取消“{tz} 启动”标记（不会结束进程）", "Clear the \"Started as {tz}\" marker (process stays running)"],
  cancelLaunch: ["取消时区启动", "Cancel timezone launch"],
  staleLaunch: ["出口已变，需重启", "Egress changed — restart required"],
  firewallAlways: ["防火墙阻断：始终开启", "Firewall blocking: always on"],
  blockOnDrop: ["断网时阻断", "Block when egress drops"],
  spoofLaunch: ["时区伪装启动", "Timezone spoof launch"],
  launchNeedSpoof: ["需要开启时区伪装，且出口稳定在允许国家", "Enable timezone spoof and keep egress stable in an allowed country"],
  launchWith: ["以 {tz} 启动", "Launch as {tz}"],
  launchPlain: ["带时区启动", "Launch with timezone"],
  remove: ["移除", "Remove"],
  pathPlaceholder: ["程序完整路径，例如 C:\\Tools\\app.exe", "Full program path, e.g. C:\\Tools\\app.exe"],
  browse: ["浏览…", "Browse…"],
  browsing: ["选择中…", "Selecting…"],
  add: ["添加", "Add"],
  loadingProcesses: ["读取中…", "Loading…"],
  hideProcesses: ["收起进程列表", "Hide process list"],
  showProcesses: ["从运行中的进程选择", "Choose from running processes"],
  filterProcesses: ["按名称或路径筛选", "Filter by name or path"],
  noProcesses: ["没有可添加的运行中程序。", "No running programs available to add."],

  targets: ["目标程序", "Target programs"],
  targetsHint: ["内置 codex.exe · claude.exe，可自行添加", "Built-in codex.exe · claude.exe; add your own"],
  targetsEmpty: ["还没有目标程序。启动一次 Codex / Claude 会自动登记，也可以在下方添加任意程序。", "No target programs yet. Launch Codex / Claude once to register them, or add any program below."],
  rulesActive: ["阻断规则已生效", "Block rules are active"],
  rulesNotActive: ["阻断规则未生效", "Block rules are not active"],
  rulesAbnormal: ["阻断规则状态异常", "Block rule status is abnormal"],
  notBlocked: ["未阻断", "Not blocked"],
  noTargets: ["尚未登记程序路径", "No program paths registered"],
  blockSummary: ["阻断 {n} 个 · 共 {total} 个程序", "Blocking {n} of {total} programs"],

  events: ["事件", "Events"],
  last30: ["最近 30 条", "Last 30"],
  eventsEmpty: ["还没有事件。守护开始检测后，状态变化会记录在这里。", "No events yet. Status changes are recorded here once the guard starts checking."],

  updateChecking: ["正在检查更新…", "Checking for updates…"],
  updateCurrent: ["已是最新版本", "You are up to date"],
  updateAvailable: ["发现新版本 v{version}", "Version {version} is available"],
  updateAvailableAuto: ["发现新版本 v{version}，正在自动更新…", "Version {version} found — updating automatically…"],
  updateInstalling: ["立即更新", "Update now"],
  updateDownloading: ["正在下载更新 {n}%", "Downloading update {n}%"],
  updateInstallingPhase: ["下载完成，正在安装并重启…", "Download complete — installing and restarting…"],
  updateDone: ["更新已安装", "Update installed"],
  updateError: ["更新失败：{message}", "Update failed: {message}"],
  updateRetry: ["重试", "Retry"],
  updateUnknownError: ["未知错误", "Unknown error"],

  footerText: [
    "守护随登录自动运行，关闭窗口后在托盘中继续。阻断依靠 Windows 防火墙规则，安装时的管理员授权即用于此。时区伪装只作用于通过 ProxyGuard 启动的进程，不修改系统时区，也不改变真实出口 IP。",
    "The guard starts at login and keeps running in the tray after the window is closed. Blocking uses Windows Firewall rules, which is why administrator approval is requested at installation. Timezone spoofing only affects processes launched through ProxyGuard; it does not change the system timezone or the real egress IP.",
  ],
} as const satisfies Record<string, readonly [string, string]>;

export type TKey = keyof typeof DICT;
export type Translate = (key: TKey, vars?: Record<string, string | number>) => string;

export function makeTranslator(lang: Lang): Translate {
  return (key, vars) => {
    let text: string = DICT[key][lang === "zh" ? 0 : 1];
    if (vars) {
      for (const [name, value] of Object.entries(vars)) {
        text = text.split(`{${name}}`).join(String(value));
      }
    }
    return text;
  };
}

export const COUNTRY_NAMES: Record<string, readonly [string, string]> = {
  US: ["美国", "United States"],
  JP: ["日本", "Japan"],
  SG: ["新加坡", "Singapore"],
  MY: ["马来西亚", "Malaysia"],
  KR: ["韩国", "South Korea"],
  GB: ["英国", "United Kingdom"],
  DE: ["德国", "Germany"],
  FR: ["法国", "France"],
  NL: ["荷兰", "Netherlands"],
  CA: ["加拿大", "Canada"],
  AU: ["澳大利亚", "Australia"],
  CN: ["中国", "China"],
};

/** Translate recurring backend status/log messages; keep unknown text untouched. */
const BACKEND_PATTERNS: [RegExp, string][] = [
  [/^正在进行首次出口检测…$/, "Running the first egress check…"],
  [/^出口国家 (\S+)（(\S+)）符合允许范围，目标程序可以正常联网$/, "Egress country $1 ($2) is allowed; target programs can connect."],
  [/^出口国家 (\S+)（(\S+)）符合允许范围，但部分阻断规则未能自动移除$/, "Egress country $1 ($2) is allowed, but some block rules could not be removed."],
  [/^当前 VPN 已断开或出口不在允许范围：实际出口 (.+)（(\S+)），允许 (\S+)。已断开目标程序联网$/, "VPN is down or egress is not allowed: actual egress $1 ($2), allowed $3. Target programs are blocked."],
  [/^当前 VPN 已断开或出口不在允许范围：实际出口 (.+)（(\S+)），允许 (\S+)。阻断规则尚未生效$/, "VPN is down or egress is not allowed: actual egress $1 ($2), allowed $3. Block rules are not active yet."],
  [/^无法确认出口国家（已连续失败 (\d+) 次），已断开目标程序联网以防泄露：([\s\S]*)$/, "Egress country unconfirmed ($1 consecutive failures); targets blocked to prevent leaks: $2"],
  [/^无法确认出口国家（已连续失败 (\d+) 次），且未能写入阻断规则：([\s\S]*)$/, "Egress country unconfirmed ($1 consecutive failures); block rules could not be written: $2"],
  [/^出口国家检测暂时失败（(\d+)\/(\d+)），目标程序保持阻断：([\s\S]*)$/, "Egress check temporarily failed ($1/$2); targets remain blocked: $3"],
  [/^出口国家检测失败（(\d+)\/(\d+)），再失败一次将断开目标程序：([\s\S]*)$/, "Egress check failed ($1/$2); one more failure will block targets: $3"],
  [/^出口 IP (\S+) 已稳定，可通过 ProxyGuard 以时区 (\S+) 启动目标程序$/, "Egress IP $1 is stable; targets can be launched with timezone $2."],
  [/^出口 IP 已变化，伪装时区重新匹配为 (\S+)；已启动的程序需重启才会采用新时区$/, "Egress IP changed; spoofed timezone rematched to $1. Restart launched programs to apply it."],
  [/^阻断规则移除失败（需要管理员权限）：([\s\S]*)$/, "Failed to remove block rules (administrator rights required): $1"],
  [/^阻断规则写入失败（需要管理员权限）：([\s\S]*)$/, "Failed to write block rules (administrator rights required): $1"],
  [/^部分阻断规则写入失败（(\d+)\/(\d+) 未生效）：([\s\S]*)$/, "Some block rules failed ($1/$2 not applied): $3"],
  [/^尚未登记任何目标程序路径，请先启动一次 Codex \/ Claude，或在面板中添加程序$/, "No target paths registered. Launch Codex / Claude once or add a program in the panel."],
  [/^已登记 (\d+) 个目标程序路径$/, "Registered $1 target program path(s)."],
  [/^已添加目标程序 (\S+)$/, "Added target program $1"],
  [/^已移除目标程序 (\S+)$/, "Removed target program $1"],
  [/^允许出口国家已改为 (\S+)，正在重新确认…$/, "Allowed egress country changed to $1; rechecking…"],
  [/^允许出口国家已设为 (\S+)$/, "Allowed egress country set to $1"],
  [/^已以时区 (\S+) 启动 (\S+)（仅该进程生效）$/, "Launched $2 with timezone $1 (this process only)"],
  [/^已取消 (\S+) 的时区启动记录$/, "Cleared the timezone launch record for $1"],
  [/^该程序没有时区启动记录$/, "This program has no timezone launch record"],
  [/^出口尚未稳定：需要在允许国家内连续 (\d+) 次检测到同一 IP（当前 (\d+)）。为避免时区与 IP 不一致，暂不启动$/, "Egress is not stable: the same IP must be detected $1 consecutive times in an allowed country (currently $2). Launch postponed to avoid timezone/IP mismatch."],
  [/^请输入两位国家代码，例如 US$/, "Enter a two-letter country code, e.g. US"],
  [/^请先选择程序$/, "Select a program first"],
  [/^路径包含不支持的字符（.*）$/, "The path contains unsupported characters."],
  [/^需要完整的绝对路径$/, "A full absolute path is required"],
  [/^只支持 \.exe 程序$/, "Only .exe programs are supported"],
  [/^文件不存在$/, "File not found"],
  [/^该程序已在目标列表中$/, "This program is already in the target list"],
  [/^只能移除自己添加的程序$/, "Only user-added programs can be removed"],
  [/^只能修改自己添加的程序$/, "Only user-added programs can be modified"],
  [/^防火墙阻断仅支持 Windows$/, "Firewall blocking is only supported on Windows"],
  [/^带时区启动仅支持 Windows$/, "Timezone launch is only supported on Windows"],
  [/^文件选择器仅支持 Windows$/, "The file picker is only supported on Windows"],
  [/^时区格式无效$/, "Invalid timezone"],
  [/^尚无可用的出口时区$/, "No egress timezone available yet"],
  [/^无法确定程序所在目录$/, "Could not determine the program directory"],
  [/^无法打开文件选择器：([\s\S]*)$/, "Could not open the file picker: $1"],
  [/^无法执行 runas：([\s\S]*)$/, "Could not run runas: $1"],
  [/^无法执行 netsh：([\s\S]*)$/, "Could not run netsh: $1"],
  [/^启动失败（runas 退出码 (.*)）([\s\S]*)$/, "Launch failed (runas exit code $1) $2"],
];

export function localizeBackend(text: string | null | undefined, lang: Lang): string | null {
  if (!text) return text ?? null;
  if (lang === "zh") return text;
  for (const [pattern, replacement] of BACKEND_PATTERNS) {
    if (pattern.test(text)) return text.replace(pattern, replacement);
  }
  return text;
}
