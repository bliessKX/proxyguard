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

**出口異常時的程式層級網路護欄。 **

ProxyGuard 是一款 Windows 桌面守護程式。它持續偵測本機公網出口國家，一旦發現出口不在允許範圍（通常是 VPN 斷開或偵測失敗），便立即為指定的目標程式寫入 Windows 防火牆出站阻斷規則並彈出提示；出口恢復後自動撤銷規則，程式重新連網。

預設保護 `codex.exe` 與 `claude.exe`。從 0.5.0 起可新增任意 `.exe`，並提供」時區一致性啟動」；從 0.5.2 起支援帶有簽署校驗的自動更新。

> [!IMPORTANT]
> 這是**程式層級**的 fail-closed 護欄，不是零洩漏的核心級開關。偵測間隔為 5 秒，規則寫入需要時間，已建立的連線可能不會立即中斷。使用前請閱讀已知邊界。

---

## 功能特性

- **出口監控與自動阻斷** — 每 5 秒偵測公網出口 IP，IP 變更時才查詢國家。出口不在允許國家，或連續兩次無法確認時，按失敗處理並阻斷目標程序。
- **程式級防火牆規則** — 依可執行檔路徑為 `codex.exe`、`claude.exe` 及自選程式寫入出站阻斷規則；出口恢復後自動刪除，避免」一刀切」斷網。
- **自選目標程式** — 透過檔案選擇器、執行過程清單或手動輸入新增任意 `.exe`，每個程式可獨立開關」斷網時阻斷」與」時區偽裝啟動」。
- **時區一致性啟動** — 出口穩定後，透過 ProxyGuard 啟動目標程式時僅為其子程序設定 `TZ` 環境變量，使本機時區與出口 IP 所在地一致。不修改系統時區、不注入 DLL、不改寫網路流量。
- **低幹擾常駐** — 安裝時一次 UAC 授權，由最高權限計劃任務後台運行；關閉視窗只是隱藏到托盤。
- **簽名自動更新** — 啟動靜默檢查 GitHub Releases，發現新版後一鍵下載、驗簽、安裝並重新啟動；升級期間保持 fail-closed。

## 快速入門

### 1. 安裝

從 [Releases](https://github.com/bliessKX/proxyguard/releases/latest) 下載 `ProxyGuard_0.5.2_x64-setup.exe` 並運行，在 UAC 彈跳窗中點」是」。這是唯一需要的管理員授權，用於寫入防火牆規則並註冊開機自啟動計劃任務。

安裝完成後守護程式自動運行，托盤圖示常駐。

> 已安裝 0.5.0 的使用者：0.5.0 **沒有內建更新器**，請手動安裝一次 0.5.2，之後即可自動更新。卸載舊版不會遺失配置（`guard.json` 位於 AppData）。

### 2. 設定允許的出口國家

在面板中選擇」允許的出口國家」（預設 `US`）。出口 IP 不在該清單內即視為異常。

### 3. 登記目標程序

啟動一次 Codex 或 Claude，程式路徑會自動登記，之後即使它們未在執行，阻斷規則也會生效。

需要守護其他程式時，在”目標程式”面板中：

- 點 **瀏覽…** 選擇 exe；
- 或點 **從運行中的進程選擇**，篩選後點選；
- 或直接輸入完整路徑並回車。

每個自選程序可獨立設定：

| 開關 | 作用 |
| --- | --- |
| 斷網時阻斷 | 出口不在允許國家（或無法確認）時寫入防火牆出站阻斷規則；恢復後自動刪除。關閉開關或移除程序會立即撤銷其規則。 |
| 時區偽裝啟動 | 允許透過 ProxyGuard 帶出口時區啟動該程式。 |

內建的 `codex.exe` / `claude.exe` 始終受阻斷保護，無法移除。路徑必須是已存在的絕對路徑 `.exe`，且不能包含 `" % & | < > ^ !` 等會破壞命令列的字元。

### 4.（可選）以出口時區啟動程序

出口穩定判定通過後，面板顯示”時區偽裝就緒”，此時可用”以 xxx 啟動”按鈕啟動目標程式。詳見工作原理。

## 工作原理

**出口判定。 ** 每 5 秒請求 `api.ipify.org` 取得公網 IP；僅在 IP 變更時請求 `ipwho.is` 查詢國家與 IANA 時區。出口國家不在允許清單、或連續兩次查詢失敗時，立即為目標程式寫入 Windows 防火牆出站阻斷規則；恢復後自動清除規則。 GeoIP 是資料庫歸屬，不等同於實體位置。

**出口穩定性。 ** 連續 3 次偵測到同一個允許國家的出口 IP 後，才開放時區一致性啟動。出口不在允許範圍、偵測失敗或 IP 變更時計數重設。

**時區一致性啟動。 ** 透過 ProxyGuard 啟動目標程式時，只給該子程序設定 `TZ` 環境變量，取值為出口 IP 所在地時區（`ipwho.is` 的 `timezone.id`；缺失時回退到該國主時區，如 US → `America/New_York`）。守護程式以最高權限執行，因此目標程式透過 `runas /trustlevel:0x20000`（基本使用者權限）啟動，不會繼承管理員權限；失敗時不會靜默退回提權啟動。 IP 變更後已啟動的程式不會被動改動，清單會標示」出口已變，需重新啟動」。

**生命週期。 ** 關閉視窗只是隱藏到托盤，守護繼續運行。托盤」退出」會停止守護，但已寫入的阻斷規則會保留，直到下次啟動重新判定。解除安裝時安裝器先刪除本程式所建立的所有防火牆規則，再刪除排程任務。

## 自動更新

從 0.5.2 起，應用程式啟動時靜默檢查更新，面板頂部也可手動點」檢查更新」。發現新版後點”立即更新”，自動完成下載、簽名校驗、安裝與重新啟動。

- 更新來源：`https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- 使用 Tauri updater 的 minisign 簽章校驗，公鑰內建於 `src-tauri/tauri.conf.json`。
- 更新安裝由已提權的守護程序觸發，NSIS 鉤子會重建並立即啟動計劃任務；升級期間防火牆規則保持原狀（fail-closed），不會留下”已卸載但無防護”的視窗。

維護者發布新版本：同步修改 `package.json`、`src-tauri/tauri.conf.json`、`src-tauri/Cargo.toml` 三處版本號，設定 GitHub Actions Secret `TAURI_SIGNING_PRIVATE_KEY`，然後推播小寫 tag `vX.Y.Z`。 CI 會簽署並上傳 `.exe`、`.sig` 與 `latest.json`。私鑰務必離線備份，**絕不提交倉庫**。

## 文件

- [更新歷史（CHANGELOG）](../CHANGELOG.md) — 原 README 全文，記錄 0.3.0 / 0.4.0 / 0.5.0 / 0.5.2 各版本的詳細說明與變更
- [多語言文檔](README.md) — English、繁體中文、日本語 等 23 種語言翻譯
- 從原始碼構建
- 已知邊界

### 從原始碼構建

需要 Windows、Node.js LTS、Rust（MSVC 工具鏈）、Microsoft C++ Build Tools 與 WebView2 Runtime。

```powershell
npm install
npx tauri icon .\app-icon.png   # 首次构建前生成 src-tauri/icons，源码包未包含图标
npm run desktop:build           # 产物位于 src-tauri\target\release\bundle\nsis\
```

本地產生簽名金鑰並帶簽名建置：

```powershell
npx tauri signer generate -w ~/.tauri/proxyguard.key --ci
$env:TAURI_SIGNING_PRIVATE_KEY = (Get-Content ~/.tauri/proxyguard.key -Raw)
npm run desktop:build
```

### 已知邊界

- **不是零洩漏的核心級開關。 ** 偵測有 5 秒間隔，規則寫入需要幾百毫秒，期間可能有流量通過；已建立的 TCP 連線通常要等重建才會生效。
- **按程式路徑阻斷。 ** 只能覆蓋已登記的 exe 本體。 Claude Code 若以 `node.exe` 運行 CLI（npm 安裝方式），無法精確阻斷；Claude 桌面版的子進程若路徑不同也不覆蓋。
- **偵測的是本機系統出口**，不是每個行程的實際出口。若目標程式繞過系統路由（例如自帶代理），則偵測結果不能代表它的真實出口。
- **時區偽裝只能偽裝時區，偽裝不了 IP。 ** 目標程式使用的仍是真實出口 IP。本專案不做 HTTPS 中間人，也不改變目標服務對地區的判斷規則，不保證通過任何地區檢查。
- **`TZ` 並非所有程式都認。 ** Node.js、Python、Go 及多數跨平台程式會讀取；直接呼叫 Windows API 的原生程式或部分 Chromium/Electron 程式會忽略。僅對透過 ProxyGuard 啟動的時刻生效。
- **需要管理員權限運行。 ** 以一般使用者啟動時防火牆寫入會失敗，介面會顯示錯誤，不會誤報為已阻斷。
- **第三方服務。 ** 公網 IP 與國家/時區查詢分別發送至 `api.ipify.org` 和 `ipwho.is`；在受管設備上使用前請確認組織政策。
- 本工具不會修改 WDAC、Defender 或任何系統安全性原則。

## 介面預覽

| 偵測中 | 放行 | 斷開 |
| --- | --- | --- |
| <img src="https://github.com/user-attachments/assets/0e37858d-1d69-4dd6-b1eb-e6093a2bf8a4" alt="检测中" width="420" /> | <img src="https://github.com/user-attachments/assets/f5079db3-a953-4584-9434-a560ad793ae3" alt="放行" width="420" /> | <img src="https://github.com/user-attachments/assets/df563efb-c394-4736-b8c6-131ecfc11f0c" alt="断开" width="420" /> |

## 常見問題

<details>
<summary>0.5.0 能自動升級到 0.5.2 嗎？</summary>

不能。 0.5.0 沒有內建更新器。請手動安裝一次 0.5.2，此後即可自動檢查更新。從 0.5.2 起的版本皆支援自動更新。

</details>

<details>
<summary>關閉視窗後還在保護嗎？</summary>

在。關閉視窗只是隱藏到托盤，守護程序繼續檢測並維護防火牆規則。托盤選單中的」退出」才會停止守護，但已寫入的規則會保留到下次啟動重新判定。

</details>

<details>
<summary>時區偽裝會改變我的 IP 或服務地區判斷嗎？</summary>

不會。它只給目標子程序設定 `TZ` 環境變量，讓本地時區與出口 IP 一致。真實出口 IP 不變，也不改變任何服務端的地區規則。請自行確認目標服務的使用條款。

</details>

<details>
<summary>為什麼 Claude Code（node.exe）沒有被阻斷？</summary>

ProxyGuard 會依可執行檔案路徑阻斷。 npm 安裝的 Claude Code 以 `node.exe` 運行，無法精確識別；為了不誤傷其他 Node 程序，本項目不會全域阻斷 `node.exe`。如需保護，請使用有獨立 exe 路徑的桌面版或自行新增對應 exe。

</details>

<details>
<summary>更新安全嗎？需要我手動下載嗎？</summary>

發現新版後點選」立即更新」即可，下載、驗簽、安裝、重開機全自動。更新套件使用 minisign 簽名，公鑰內建在應用程式中；簽名不匹配會拒絕安裝。 `.sig` 與 `latest.json` 由更新器自動使用，無需手動下載。

</details>

<details>
<summary>需要我一直保持管理員權限運作嗎？</summary>

安裝時授權一次即可。防火牆寫入與開機自啟動由最高權限的排程任務完成，日常運轉時不再彈 UAC。目標程式透過 `runas /trustlevel:0x20000` 以基本使用者權限啟動，不會繼承管理員權限。

</details>

<details>
<summary>設定會遺失嗎？</summary>

不會。 `guard.json` 儲存於 AppData，升級和卸載重裝均不會刪除。 0.4.0 起的配置可被 0.5.x 直接讀取，無需遷移。

</details>

## 貢獻

歡迎透過 [Issues](https://github.com/bliessKX/proxyguard/issues) 報告問題或提出建議，也可以透過 [Pull Requests](https://github.com/bliessKX/proxyguard/pulls) 改進程式碼與文件。

提交前請確認：

- `npm run build` 通過；
- 涉及防火牆規則、排程任務或安裝鉤子的改動，請在 Windows 上完成安裝/解除安裝/升級實測；
- 不要提交簽章私鑰與 IDE 本機配置。

翻譯文件請從 [docs/README.en.md](README.en.md) 或本文件開始，保持章節結構一致。

## 免責聲明

本專案僅用於合法的系統配置管理、網路故障診斷與個人工具開發。請以合規方式使用，並自行確認目標程序與服務條款。作者不保證本工具適用於任何特定場景，也不對因使用本工具所產生的損失負責。

本項目不提供任何第三方軟體的授權、金鑰或啟動權限，也不鼓勵繞過服務方的區域限製或授權機制。關於負責任使用的邊界，請閱讀已知邊界。

## 許可

本項目採用 [MIT 許可證](../LICENSE)。
