<p align="center">
  <img src="../app-icon.png" alt="ProxyGuard" width="128" />
</p>

<p align="center">
  <a href="README.en.md">English</a> ·
  <a href="../README.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.vi.md">Tiếng Việt</a> ·
  <a href="README.th.md">ไทย</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.pt-BR.md">Português (Brasil)</a> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.fa.md">فارسی</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.it.md">Italiano</a> ·
  <a href="README.el.md">Ελληνικά</a> ·
  <a href="README.ml.md">മലയാളം</a> ·
  <a href="README.ur-ROM.md">Roman Urdu</a> ·
  <a href="README.ro.md">Română</a> ·
  <a href="README.bg.md">Български</a>
</p>

<p align="center">
  <a href="https://github.com/bliessKX/proxyguard/releases"><img src="https://img.shields.io/github/v/release/bliessKX/proxyguard?style=flat-square" alt="Latest release" /></a>
  <img src="https://img.shields.io/github/stars/bliessKX/proxyguard?style=flat-square" alt="Stars" />
  <img src="https://img.shields.io/badge/platform-Windows-0078D6?style=flat-square&logo=windows" alt="Platform: Windows" />
  <img src="https://img.shields.io/badge/stack-Tauri%202%20%7C%20Rust%20%7C%20React-orange?style=flat-square" alt="Tech stack" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="License: MIT" />
</p>

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

# ProxyGuard

**Program-level network guardrails when exits are abnormal. **

ProxyGuard is a Windows desktop daemon. It continuously detects the local public network egress country. Once it finds that the egress is not within the allowed range (usually due to VPN disconnection or detection failure), it immediately writes Windows Firewall outbound blocking rules for the specified target program and pops up a prompt; after the egress is restored, the rules are automatically revoked and the program is reconnected to the Internet.

`codex.exe` and `claude.exe` are protected by default. Starting from 0.5.0, any `.exe` can be added and "time zone consistency startup" is provided; starting from 0.5.1, signed automatic updates are supported; from 0.5.2, the interface language and automatic install can be configured in Settings.

> [!IMPORTANT]
> This is a **program-level** fail-closed guardrail, not a zero-leakage kernel-level switch. The detection interval is 5 seconds, rule writing takes time, and established connections may not be interrupted immediately. Please read known boundaries before use.

---

## Features

- **Exit monitoring and automatic blocking** — Detect the public network egress IP every 5 seconds, and query the country only when the IP changes. If the egress is not from a permitted country, or cannot be confirmed twice in a row, it will be treated as a failure and the target program will be blocked.
- **Program-level firewall rules** - Write outbound blocking rules for `codex.exe`, `claude.exe` and optional programs according to the executable file path; automatically delete them after the egress is restored to avoid "one-size-fits-all" network disconnection.
- **Self-selected target program** - Add any `.exe` through the file selector, running process list or manual input. Each program can independently switch "Block when disconnected" and "Time zone camouflage startup".
- **Time Zone Consistent Start** — After the egress is stable, when starting the target program through ProxyGuard, only the `TZ` environment variable is set for its child process, so that the local time zone is consistent with the location of the egress IP. Does not modify the system time zone, inject DLLs, or rewrite network traffic.
- **Low Interference Permanent** — One-time UAC authorization during installation, running in the background by the highest-privilege scheduled task; closing the window just hides it in the tray.
- **Signature automatic update** — Start silently checking GitHub Releases. Once a new version is found, download, verify, install and restart with one click; keep fail-closed during the upgrade.

## Quick Start

### 1. Installation

Download `ProxyGuard_0.5.2_x64-setup.exe` from [Releases](https://github.com/bliessKX/proxyguard/releases/latest) and run it, click "Yes" in the UAC pop-up window. This is the only administrator authorization required to write firewall rules and register auto-start scheduled tasks.

After the installation is completed, the daemon process runs automatically and the tray icon is permanent.

> Users who have installed 0.5.0: 0.5.0 **does not have a built-in updater**, please install 0.5.2 manually once, and then it will automatically update. Uninstalling the old version will not lose the configuration (`guard.json` is located in AppData).

### 2. Set allowed egress countries

Select "Allowed egress countries" in the panel (default `US`). If the egress IP is not in this list, it is considered an exception.

### 3. Register target program

Once you start Codex or Claude, the program paths will be automatically registered, and then the blocking rules will take effect even if they are not running.

When you need to protect other programs, in the "Target Program" panel:

- Click **Browse...** to select exe;
- Or click **Select from running processes**, filter and click;
- Or enter the full path directly and press Enter.

Each optional program can be set independently:

| switch | function |
| --- | --- |
| Block when the network is disconnected | Write the firewall outbound blocking rule when the egress is not from a permitted country (or cannot be confirmed); it will be automatically deleted after recovery. Turning off the switch or removing the program immediately revokes its rules. |
| Time Zone Masquerade Launch | Allows the program to be launched with the exit time zone via ProxyGuard. |

The built-in `codex.exe` / `claude.exe` are always blocked and cannot be removed. The path must be an existing absolute path `.exe`, and cannot contain characters such as `" % & | < > ^ !` that will damage the command line.

### 4. (Optional) Start the program with the exit time zone

After the egress stability determination is passed, the panel displays "Time zone camouflage ready". At this time, the "Start with xxx" button can be used to start the target program. See working principle for details.

## Working principle

**Export determination. ** Request `api.ipify.org` every 5 seconds to obtain the public IP; only request `ipwho.is` to query the country and IANA time zone when the IP changes. When the egress country is not in the allowed list, or the query fails twice in a row, Windows Firewall outbound blocking rules are immediately written for the target program; the rules are automatically cleared after recovery. GeoIP is a database attribution, not the same as a physical location.

**Export stability. ** Time zone consistency is enabled only after the egress IP of the same allowed country is detected three times in a row. The count is reset when the egress is outside the allowed range, detection fails, or the IP changes.

**Time zone consistency enabled. ** When starting the target program through ProxyGuard, only set the `TZ` environment variable for the sub-process, and the value is the time zone where the egress IP is located (`timezone.id` of `ipwho.is`; if missing, it will fall back to the main time zone of the country, such as US → `America/New_York`). The daemon runs with the highest privileges, so the target program is started with `runas /trustlevel:0x20000` (basic user rights) and will not inherit administrator rights; it will not silently fall back to privileged startup on failure. Programs that have been started after the IP changes will not be passively changed, and the list will be marked "Exit has changed and needs to be restarted".

**Life cycle. ** Closing the window just hides it in the tray and the daemon continues to run. "Exiting" the tray will stop guarding, but the written blocking rules will be retained until re-determination is started next time. When uninstalling, the installer first deletes all firewall rules created by this program and then deletes scheduled tasks.

## Automatic update

Starting from 0.5.1, the application silently checks for updates at startup. From 0.5.2, use **Settings** in the top-right corner to switch the interface language (Chinese / English), run a manual **Check for updates**, and enable **Install new versions automatically**.

- Automatic updates on: a new version found at startup is downloaded, signature-verified, installed and restarted without confirmation.
- Automatic updates off: you are only notified and can choose **Update now** yourself.

Either way, update packages are verified with minisign, and firewall rules remain in place during the upgrade (fail-closed).

- Update source: `https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- Use Tauri updater's minisign signature verification, the public key is built in `src-tauri/tauri.conf.json`.
- The update installation is triggered by the elevated daemon process, the NSIS hook will be rebuilt and the scheduled task will be started immediately; the firewall rules will remain intact (fail-closed) during the upgrade, and the "uninstalled but unprotected" window will not be left.

The maintainer releases a new version: synchronously modify the three version numbers of `package.json`, `src-tauri/tauri.conf.json`, and `src-tauri/Cargo.toml`, configure the GitHub Actions Secret `TAURI_SIGNING_PRIVATE_KEY`, and then push the lowercase tag `vX.Y.Z`. CI will sign and upload `.exe`, `.sig` and `latest.json`. The private key must be backed up offline and **never submitted to the warehouse**.

## Documentation

- [Update History (CHANGELOG)](../CHANGELOG.md) — The full text of the original README, recording the detailed description and changes of each version of 0.3.0 / 0.4.0 / 0.5.0 / 0.5.1 / 0.5.2
- [Multi-language document](README.md) — Translation in 23 languages including English, Traditional Chinese, and Japanese
- Build from source
- known boundaries

### Build from source

Requires Windows, Node.js LTS, Rust (MSVC toolchain), Microsoft C++ Build Tools, and WebView2 Runtime.

```powershell
npm install
npx tauri icon .\app-icon.png   # 首次构建前生成 src-tauri/icons，源码包未包含图标
npm run desktop:build           # 产物位于 src-tauri\target\release\bundle\nsis\
```

Generate the signing key locally and build with signature:

```powershell
npx tauri signer generate -w ~/.tauri/proxyguard.key --ci
$env:TAURI_SIGNING_PRIVATE_KEY = (Get-Content ~/.tauri/proxyguard.key -Raw)
npm run desktop:build
```

### Known boundaries

- **Not a zero leak kernel level switch. ** There is a 5-second interval for detection, and rule writing takes hundreds of milliseconds. Traffic may pass through during this period; the established TCP connection usually does not take effect until it is reestablished.
- **Block by program path. ** Only the registered exe body can be overwritten. If Claude Code runs the CLI (npm installation method) with `node.exe`, it cannot be blocked accurately; if the sub-process of Claude desktop version has different paths, it will not be overwritten.
- **What is detected is the local system exit**, not the actual exit of each process. If the target program bypasses system routing (for example, comes with its own proxy), the detection results cannot represent its true exit.
- **Time zone camouflage can only camouflage the time zone, but not the IP. ** The target program still uses the real egress IP. This project does not act as an HTTPS middleman, nor does it change the target service's region judgment rules, and does not guarantee passing any region inspection.
- **`TZ` is not recognized by all programs. ** Node.js, Python, Go and most cross-platform programs will read it; native programs that directly call Windows API or some Chromium/Electron programs will ignore it. Only takes effect when started via ProxyGuard.
- **Requires administrator rights to run. ** When started as a normal user, writing to the firewall will fail, and the interface will display an error and will not be mistakenly reported as blocked.
- **Third Party Services. ** Public IP and country/time zone queries are sent to `api.ipify.org` and `ipwho.is` respectively; please confirm organizational policy before use on managed devices.
- This tool does not modify WDAC, Defender, or any system security policies.

## Interface preview

| Under detection | Release | Disconnect |
| --- | --- | --- |
| <img src="https://github.com/user-attachments/assets/0e37858d-1d69-4dd6-b1eb-e6093a2bf8a4" alt="检测中" width="420" /> | <img src="https://github.com/user-attachments/assets/f5079db3-a953-4584-9434-a560ad793ae3" alt="放行" width="420" /> | <img src="https://github.com/user-attachments/assets/df563efb-c394-4736-b8c6-131ecfc11f0c" alt="断开" width="420" /> |

## FAQ

<details>
<summary>Can 0.5.0 be upgraded automatically?</summary>

No. 0.5.0 does not have a built-in updater. Please install 0.5.2 manually once and it will automatically check for updates thereafter. Automatic updates have been supported since 0.5.1.

</details>

<details>
<summary>Is it still protected after closing the window?</summary>

In. Closing the window simply hides it to the tray, and the daemon continues to detect and maintain firewall rules. The guard will be stopped only by "Exit" in the tray menu, but the written rules will be retained until the next startup to re-judge.

</details>

<details>
<summary>Will time zone masquerading change my IP or service area determination?</summary>

Won't. It only sets the `TZ` environment variable for the target child process to make the local time zone consistent with the egress IP. The real egress IP remains unchanged, and any server-side regional rules are not changed. Please confirm the terms of use of the target service yourself.

</details>

<details>
<summary>Why is Claude Code (node.exe) not blocked?</summary>

ProxyGuard blocks by executable file path. The Claude Code installed by npm runs as `node.exe` and cannot be accurately identified; in order not to accidentally damage other Node programs, this project will not globally block `node.exe`. If you need protection, please use the desktop version with an independent exe path or add the corresponding exe yourself.

</details>

<details>
<summary>Is the update safe? Do I need to download it manually?</summary>

After discovering the new version, click "Update Now" to download, verify, install, and restart automatically. Update packages are signed with minisign, and the public key is built into the app; mismatching signatures will deny installation. `.sig` and `latest.json` are automatically used by the updater and do not require manual downloading.

</details>

<details>
<summary>Do I need to keep running with administrator rights?</summary>

Just authorize it once during installation. Firewall writing and automatic startup are completed by the highest-privileged scheduled tasks, and UAC will no longer be triggered during daily operation. The target program is launched with basic user rights via `runas /trustlevel:0x20000` and does not inherit administrator rights.

</details>

<details>
<summary>Will the configuration be lost?</summary>

No. `guard.json` is saved in AppData and will not be deleted by upgrading, uninstalling and reinstalling. Configurations starting from 0.4.0 can be read directly by 0.5.x without migration.

</details>

## Contribute

Feel free to report issues or make suggestions via [Issues](https://github.com/bliessKX/proxyguard/issues), or improve the code and documentation via [Pull Requests](https://github.com/bliessKX/proxyguard/pulls).

Please confirm before submitting:

- `npm run build` passed;
- For changes involving firewall rules, scheduled tasks or installation hooks, please complete the actual installation/uninstallation/upgrade test on Windows;
- Do not commit the signing private key with the IDE local configuration.

Please start from [docs/README.en.md](README.en.md) or this file when translating the document, keeping the chapter structure consistent.

## Disclaimer

This project is only used for legal system configuration management, network fault diagnosis and personal tool development. Please use it in a compliant manner and confirm the target program and service terms yourself. The author does not guarantee that this tool is suitable for any specific scenario, nor is it responsible for any losses caused by the use of this tool.

This project does not provide licenses, keys or activation rights for any third-party software, nor does it encourage bypassing the service provider's regional restrictions or authorization mechanisms. For boundaries on responsible use, read Known Boundaries.

## License

This project is licensed under the [MIT License](../LICENSE).
