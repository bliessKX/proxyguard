<p align="center">
  <img src="app-icon.png" alt="ProxyGuard" width="128" />
</p>

<p align="center">
  <a href="docs/README.en.md">English</a> ·
  <strong>简体中文</strong> ·
  <a href="docs/README.zh-TW.md">繁體中文</a> ·
  <a href="docs/README.ja.md">日本語</a> ·
  <a href="docs/README.ko.md">한국어</a> ·
  <a href="docs/README.tr.md">Türkçe</a> ·
  <a href="docs/README.ru.md">Русский</a> ·
  <a href="docs/README.vi.md">Tiếng Việt</a> ·
  <a href="docs/README.th.md">ไทย</a> ·
  <a href="docs/README.de.md">Deutsch</a> ·
  <a href="docs/README.es.md">Español</a> ·
  <a href="docs/README.fr.md">Français</a> ·
  <a href="docs/README.uk.md">Українська</a> ·
  <a href="docs/README.pl.md">Polski</a> ·
  <a href="docs/README.pt-BR.md">Português (Brasil)</a> ·
  <a href="docs/README.ar.md">العربية</a> ·
  <a href="docs/README.fa.md">فارسی</a> ·
  <a href="docs/README.id.md">Bahasa Indonesia</a> ·
  <a href="docs/README.it.md">Italiano</a> ·
  <a href="docs/README.el.md">Ελληνικά</a> ·
  <a href="docs/README.ml.md">മലയാളം</a> ·
  <a href="docs/README.ur-ROM.md">Roman Urdu</a> ·
  <a href="docs/README.ro.md">Română</a> ·
  <a href="docs/README.bg.md">Български</a>
</p>

<p align="center">
  <a href="https://github.com/bliessKX/proxyguard/releases"><img src="https://img.shields.io/github/v/release/bliessKX/proxyguard?style=flat-square" alt="Latest release" /></a>
  <img src="https://img.shields.io/github/stars/bliessKX/proxyguard?style=flat-square" alt="Stars" />
  <img src="https://img.shields.io/badge/platform-Windows-0078D6?style=flat-square&logo=windows" alt="Platform: Windows" />
  <img src="https://img.shields.io/badge/stack-Tauri%202%20%7C%20Rust%20%7C%20React-orange?style=flat-square" alt="Tech stack" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="License: MIT" />
</p>

# ProxyGuard

**出口异常时的程序级网络护栏。**

ProxyGuard 是一款 Windows 桌面守护程序。它持续检测本机公网出口国家，一旦发现出口不在允许范围（通常是 VPN 断开或检测失败），便立即为指定的目标程序写入 Windows 防火墙出站阻断规则并弹出提示；出口恢复后自动撤销规则，程序重新联网。

默认保护 `codex.exe` 与 `claude.exe`。从 0.5.0 起可添加任意 `.exe`，并提供”时区一致性启动”；从 0.5.1 起支持带签名校验的自动更新；从 0.5.2 起可在设置中切换界面语言并开启自动安装；从 0.5.3 起可选出口国家扩充到 149 个国家/地区。

[快速入门](#快速入门) · [功能特性](#功能特性) · [工作原理](#工作原理) · [文档](#文档) · [常见问题](#常见问题) · [贡献](#贡献) · [免责声明](#免责声明)

> [!IMPORTANT]
> 这是**程序级**的 fail-closed 护栏，不是零泄露的内核级开关。检测间隔为 5 秒，规则写入需要时间，已建立的连接可能不会立即中断。使用前请阅读[已知边界](#已知边界)。

---

## 功能特性

- **出口监控与自动阻断** — 每 5 秒检测公网出口 IP，IP 变化时才查询国家。出口不在允许国家，或连续两次无法确认时，按失败处理并阻断目标程序。
- **程序级防火墙规则** — 按可执行文件路径为 `codex.exe`、`claude.exe` 及自选程序写入出站阻断规则；出口恢复后自动删除，避免”一刀切”断网。
- **自选目标程序** — 通过文件选择器、运行中进程列表或手动输入添加任意 `.exe`，每个程序可独立开关”断网时阻断”与”时区伪装启动”。
- **时区一致性启动** — 出口稳定后，通过 ProxyGuard 启动目标程序时仅为其子进程设置 `TZ` 环境变量，使本地时区与出口 IP 所在地一致。不修改系统时区、不注入 DLL、不改写网络流量。
- **低干扰常驻** — 安装时一次 UAC 授权，由最高权限计划任务后台运行；关闭窗口只是隐藏到托盘。
- **签名自动更新** — 启动静默检查 GitHub Releases，发现新版后一键下载、验签、安装并重启；升级期间保持 fail-closed。

## 快速入门

### 1. 安装

从 [Releases](https://github.com/bliessKX/proxyguard/releases/latest) 下载 `ProxyGuard_0.5.3_x64-setup.exe` 并运行，在 UAC 弹窗中点”是”。这是唯一需要的管理员授权，用于写入防火墙规则并注册开机自启计划任务。

安装完成后守护进程自动运行，托盘图标常驻。

> 已安装 0.5.0 的用户：0.5.0 **没有内置更新器**，请手动安装一次 0.5.3，之后即可自动更新。卸载旧版不会丢失配置（`guard.json` 位于 AppData）。

### 2. 设置允许的出口国家

在面板中选择”允许的出口国家”（默认 `US`）。出口 IP 不在该列表内即视为异常。

### 3. 登记目标程序

启动一次 Codex 或 Claude，程序路径会被自动登记，之后即使它们未在运行，阻断规则也会生效。

需要守护其他程序时，在”目标程序”面板中：

- 点 **浏览…** 选择 exe；
- 或点 **从运行中的进程选择**，筛选后点选；
- 或直接输入完整路径并回车。

每个自选程序可独立设置：

| 开关 | 作用 |
| --- | --- |
| 断网时阻断 | 出口不在允许国家（或无法确认）时写入防火墙出站阻断规则；恢复后自动删除。关闭开关或移除程序会立即撤销其规则。 |
| 时区伪装启动 | 允许通过 ProxyGuard 带出口时区启动该程序。 |

内置的 `codex.exe` / `claude.exe` 始终受阻断保护，不能移除。路径必须是已存在的绝对路径 `.exe`，且不能包含 `" % & | < > ^ !` 等会破坏命令行的字符。

### 4.（可选）以出口时区启动程序

出口稳定判定通过后，面板显示”时区伪装就绪”，此时可用”以 xxx 启动”按钮启动目标程序。详见[工作原理](#工作原理)。

## 工作原理

**出口判定。** 每 5 秒请求 `api.ipify.org` 获取公网 IP；仅在 IP 变化时请求 `ipwho.is` 查询国家与 IANA 时区。出口国家不在允许列表、或连续两次查询失败时，立即为目标程序写入 Windows 防火墙出站阻断规则；恢复后自动清除规则。GeoIP 是数据库归属，不等同于物理位置。

**出口稳定性。** 连续 3 次检测到同一个允许国家的出口 IP 后，才开放时区一致性启动。出口不在允许范围、检测失败或 IP 变化时计数重置。

**时区一致性启动。** 通过 ProxyGuard 启动目标程序时，只给该子进程设置 `TZ` 环境变量，取值为出口 IP 所在地时区（`ipwho.is` 的 `timezone.id`；缺失时回退到该国家主时区，如 US → `America/New_York`）。守护进程以最高权限运行，因此目标程序通过 `runas /trustlevel:0x20000`（基本用户权限）启动，不会继承管理员权限；失败时不会静默退回提权启动。IP 变化后已启动的程序不会被动改动，列表会标记”出口已变，需重启”。

**生命周期。** 关闭窗口只是隐藏到托盘，守护继续运行。托盘”退出”会停止守护，但已写入的阻断规则会保留，直到下次启动重新判定。卸载时安装器先删除本程序创建的所有防火墙规则，再删除计划任务。

## 自动更新

从 0.5.1 起，应用启动时静默检查更新。从 0.5.2 起，面板右上角的 **设置** 中可以切换界面语言（中文 / English）、手动点 **检查更新**，并勾选 **发现新版本时自动安装**。

- 开启自动更新：启动检查命中新版后自动下载、验签、安装并重启，无需手动确认。
- 关闭自动更新：仅提示发现新版本，由你点 **立即更新** 决定是否安装。

无论哪种方式，更新包都会经过 minisign 签名校验；升级期间防火墙规则保持原状（fail-closed）。

- 更新源：`https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- 使用 Tauri updater 的 minisign 签名校验，公钥内置于 `src-tauri/tauri.conf.json`。
- 更新安装由已提权的守护进程触发，NSIS 钩子会重建并立即启动计划任务；升级期间防火墙规则保持原状（fail-closed），不会留下”已卸载但无防护”的窗口。

维护者发布新版本：同步修改 `package.json`、`src-tauri/tauri.conf.json`、`src-tauri/Cargo.toml` 三处版本号，配置 GitHub Actions Secret `TAURI_SIGNING_PRIVATE_KEY`，然后推送小写 tag `vX.Y.Z`。CI 会签名并上传 `.exe`、`.sig` 与 `latest.json`。私钥务必离线备份，**绝不提交仓库**。

## 文档

- [更新历史（CHANGELOG）](CHANGELOG.md) — 原 README 全文，记录 0.3.0 / 0.4.0 / 0.5.0 / 0.5.1 / 0.5.2 / 0.5.3 各版本的详细说明与变更
- [多语言文档](docs/) — English、繁體中文、日本語 等 23 种语言翻译
- [从源码构建](#从源码构建)
- [已知边界](#已知边界)

### 从源码构建

需要 Windows、Node.js LTS、Rust（MSVC 工具链）、Microsoft C++ Build Tools 与 WebView2 Runtime。

```powershell
npm install
npx tauri icon .\app-icon.png   # 首次构建前生成 src-tauri/icons，源码包未包含图标
npm run desktop:build           # 产物位于 src-tauri\target\release\bundle\nsis\
```

本地生成签名密钥并带签名构建：

```powershell
npx tauri signer generate -w ~/.tauri/proxyguard.key --ci
$env:TAURI_SIGNING_PRIVATE_KEY = (Get-Content ~/.tauri/proxyguard.key -Raw)
npm run desktop:build
```

### 已知边界

- **不是零泄露的内核级开关。** 检测有 5 秒间隔，规则写入需要几百毫秒，期间可能有流量通过；已建立的 TCP 连接通常要等重建才生效。
- **按程序路径阻断。** 只能覆盖已登记的 exe 本体。Claude Code 若以 `node.exe` 运行 CLI（npm 安装方式），无法精确阻断；Claude 桌面版的子进程若路径不同也不覆盖。
- **检测的是本机系统出口**，不是每个进程的实际出口。若目标程序绕过系统路由（例如自带代理），检测结果不能代表它的真实出口。
- **时区伪装只能伪装时区，伪装不了 IP。** 目标程序使用的仍是真实出口 IP。本项目不做 HTTPS 中间人，也不改变目标服务对地区的判断规则，不保证通过任何地区检查。
- **`TZ` 并非所有程序都认。** Node.js、Python、Go 及多数跨平台程序会读取；直接调用 Windows API 的原生程序或部分 Chromium/Electron 程序会忽略。仅对通过 ProxyGuard 启动的时刻生效。
- **需要管理员权限运行。** 以普通用户启动时防火墙写入会失败，界面会显示错误，不会误报为已阻断。
- **第三方服务。** 公网 IP 与国家/时区查询分别发送到 `api.ipify.org` 和 `ipwho.is`；在受管设备上使用前请确认组织政策。
- 本工具不修改 WDAC、Defender 或任何系统安全策略。

## 界面预览

| 检测中（蓝色） | 放行（淡绿） | 断网（橙色） |
| --- | --- | --- |
| <img src="docs/screenshots/checking.png" alt="检测中" width="420" /> | <img src="docs/screenshots/allowed.png" alt="放行" width="420" /> | <img src="docs/screenshots/blocked.png" alt="断网" width="420" /> |

设置面板（切换界面语言、检查更新、自动更新开关、取消时区启动标记）：

<img src="docs/screenshots/settings.png" alt="设置面板" width="420" />

## 常见问题

<details>
<summary>0.5.0 能自动升级吗？</summary>

不能。0.5.0 没有内置更新器。请手动安装一次 0.5.3，此后即可自动检查更新。从 0.5.1 起即支持自动更新。

</details>

<details>
<summary>关闭窗口后还在保护吗？</summary>

在。关闭窗口只是隐藏到托盘，守护进程继续检测并维护防火墙规则。托盘菜单中的”退出”才会停止守护，但已写入的规则会保留到下次启动重新判定。

</details>

<details>
<summary>时区伪装会改变我的 IP 或服务地区判断吗？</summary>

不会。它只给目标子进程设置 `TZ` 环境变量，让本地时区与出口 IP 一致。真实出口 IP 不变，也不改变任何服务端的地区规则。请自行确认目标服务的使用条款。

</details>

<details>
<summary>为什么 Claude Code（node.exe）没有被阻断？</summary>

ProxyGuard 按可执行文件路径阻断。npm 安装的 Claude Code 以 `node.exe` 运行，无法精确识别；为了不误伤其他 Node 程序，本项目不会全局阻断 `node.exe`。如需保护，请使用有独立 exe 路径的桌面版或自行添加对应 exe。

</details>

<details>
<summary>更新安全吗？需要我手动下载吗？</summary>

发现新版后点击”立即更新”即可，下载、验签、安装、重启全自动。更新包使用 minisign 签名，公钥内置在应用中；签名不匹配会拒绝安装。`.sig` 与 `latest.json` 由更新器自动使用，无需手动下载。

</details>

<details>
<summary>需要我一直保持管理员权限运行吗？</summary>

安装时授权一次即可。防火墙写入与开机自启由最高权限的计划任务完成，日常运行时不再弹 UAC。目标程序通过 `runas /trustlevel:0x20000` 以基本用户权限启动，不会继承管理员权限。

</details>

<details>
<summary>配置会丢吗？</summary>

不会。`guard.json` 保存在 AppData，升级和卸载重装均不会删除。0.4.0 起的配置可被 0.5.x 直接读取，无需迁移。

</details>

## 贡献

欢迎通过 [Issues](https://github.com/bliessKX/proxyguard/issues) 报告问题或提出建议，也可以通过 [Pull Requests](https://github.com/bliessKX/proxyguard/pulls) 改进代码与文档。

提交前请确认：

- `npm run build` 通过；
- 涉及防火墙规则、计划任务或安装钩子的改动，请在 Windows 上完成安装/卸载/升级实测；
- 不要提交签名私钥与 IDE 本地配置。

翻译文档请从 [docs/README.en.md](docs/README.en.md) 或本文件开始，保持章节结构一致。

## 免责声明

本项目仅用于合法的系统配置管理、网络故障诊断与个人工具开发。请以合规方式使用，并自行确认目标程序与服务条款。作者不保证本工具适用于任何特定场景，也不对因使用本工具产生的损失承担责任。

本项目不提供任何第三方软件的许可证、密钥或激活权限，也不鼓励绕过服务方的地区限制或授权机制。关于负责任使用的边界，请阅读[已知边界](#已知边界)。

## 许可

本项目采用 [MIT 许可证](LICENSE)。
