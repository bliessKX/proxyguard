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

# ProxyGuard — Egress kharab hone par program-level network guard

ProxyGuard Windows ke liye ek background daemon hai. Har 5 second mein public IP ka country check karta hai. Agar country allowed list mein na ho (aksar VPN disconnect ki wajah se) ya confirm na ho paaye, to target programs ke liye Windows Firewall mein outbound block rules likh deta hai aur notification dikhata hai. Egress wapas aane par rules apne aap hat jaate hain. Default tor par codex.exe aur claude.exe protected hain; 0.5.0 se koi bhi .exe add kar sakte hain; 0.5.1 se signed automatic updates milte hain.

> [!IMPORTANT]
> Ye program-level fail-closed guard hai, zero-leak kernel switch nahi. 5 second ka interval aur rules likhne ka time hota hai, purani connections turant nahi kat saktin.

---

## Khususiyan

- Egress monitoring aur auto block — har 5 second IP check, country sirf IP badalne par. Allowed list se bahar ya do baar confirm na hone par block.
- Program-level firewall rules — codex.exe, claude.exe aur apne exe ke liye outbound block rules, recovery par auto delete.
- Apne programs — file picker, running process list ya manual path se add; har program ke apne switches.
- Egress timezone ke saath start — sirf child process ko TZ milta hai; system timezone, registry ya DLL nahi badalta.
- Kam takleef ke saath background — install par ek hi UAC, elevated task se chalao, window band karne par tray.
- Signed auto updates — GitHub Releases check, download, signature verify, install aur restart; upgrade ke dauran protection banta rehta hai.

## Jaldi shuruat

### 1. Install

Releases se ProxyGuard_0.5.1_x64-setup.exe download karein aur UAC par "Yes" dabayein. Yehi ek hi baar admin permission hai.

### 2. Allowed country

Panel mein allowed egress country chunein (default US). List se bahar IP ko exception mana jayega.

### 3. Target programs

Codex ya Claude ek baar chalayein, paths save ho jayenge. Doosre programs "Browse" ya manual path se add karein.

### 4. Egress timezone ke saath start

Jab egress stable ho jaye to button available ho jayega. Detail "Kaam karne ka tarika" mein.

| Switch | Kaam |
| --- | --- |
| Connection katne par block | Jab egress allowed na ho ya confirm na ho to outbound block rule likhta hai, recovery par hatata hai. |
| Timezone ke saath start | ProxyGuard ke through program ko egress timezone ke saath chalane deta hai. |

## Kaam karne ka tarika

Egress ka pata — har 5 second api.ipify.org se IP, IP badalne par hi ipwho.is se country aur IANA timezone. Do lagataar failures ko block mana jata hai.

Stability — egress timezone tab milta hai jab ek hi allowed country ka IP lagataar 3 baar dikhe. IP badalne ya failure par count reset.

Timezone — sirf child process ko TZ (ipwho.is ka timezone.id ya country ka main timezone). runas /trustlevel:0x20000 se admin rights nahi milte.

Lifecycle — window band karna sirf tray mein chhupana hai; "Exit" protection rokta hai par rules agle start tak rehte hain. Uninstall par pehle rules hatate hain.

## Auto update

0.5.1 se app start par silently update check karta hai, panel mein button bhi hai. "Abhi update karein" se download, minisign verify, install aur restart hota hai.

Source: github.com/bliessKX/proxyguard/releases/latest/download/latest.json. Install elevated daemon karta hai; NSIS hook task dobara banata hai. Update ke dauran rules rehte hain (fail-closed).

- [CHANGELOG](../CHANGELOG.md) · [English](README.en.md) · [简体中文](../README.md)

## Aam sawalat

<details>
<summary>Kya 0.5.0 se upgrade ho sakta hai?</summary>

Nahi. 0.5.0 mein updater nahi; 0.5.1 ek baar manually install karein.

</details>

<details>
<summary>Window band karne ke baad bhi protection?</summary>

Haan. Window sirf tray mein chhupti hai; "Exit" hi daemon rokta hai.

</details>

<details>
<summary>Kya timezone badalne se IP badalta hai?</summary>

Nahi. Sirf child process ka TZ badalta hai; asli IP waisa hi rehta hai.

</details>

<details>
<summary>Claude Code (node.exe) kyun block nahi hota?</summary>

Block exe path se hota hai; node.exe wala CLI identify nahi hota aur globally node.exe nahi rokate.

</details>

<details>
<summary>Settings kahan rehti hain?</summary>

AppData mein guard.json mein; update ya reinstall se nahi milti.

</details>

## Hissa lena

Issues par problems batayein aur Pull Requests se sudhaar karein. Bhejne se pehle npm run build chalayein, Windows par install/uninstall/upgrade test karein aur private key commit na karein.

## Zimmedari se inkaar

Ye project qanooni configuration management aur network diagnosis ke liye hai. Target services ke rules ke mutabiq istemal karein. Author kisi bhi scenario ki guarantee nahi deta aur teesre party ke licenses nahi deta.

## License

Ye project [MIT license](../LICENSE) ke tahat hai.
