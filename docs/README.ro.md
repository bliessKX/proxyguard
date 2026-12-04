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

# ProxyGuard — Protecție de rețea per program când ieșirea eșuează

ProxyGuard este un serviciu de fundal Windows care verifică țara IP-ului public de ieșire la fiecare 5 secunde. Dacă țara nu este permisă (de obicei din cauza deconectării VPN) sau nu poate fi confirmată, scrie reguli de blocare ieșire în Windows Firewall pentru programele țintă și afișează o notificare. Când ieșirea se restabilește, regulile sunt șterse automat. Implicit protejează codex.exe și claude.exe; din 0.5.0 puteți adăuga orice .exe; din 0.5.2 sunt suportate actualizări automate semnate.

> [!IMPORTANT]
> Acesta este un gard fail-closed la nivel de program, nu un comutator la nivel de kernel fără scurgeri. Verificarea durează 5 secunde, iar conexiunile existente s-ar putea să nu fie întrerupte imediat.

---

## Caracteristici

- Monitorizarea ieșirii și blocarea automată — verificare IP la 5 secunde, țara interogată doar la schimbarea IP-ului.
- Reguli firewall per program — reguli de blocare ieșire pentru codex.exe, claude.exe și exe-urile alese, șterse automat după recuperare.
- Programe personalizate — adăugare prin selector de fișiere, lista proceselor sau cale manuală, cu comutatoare independente.
- Pornire cu fusul orar al ieșirii — doar variabila TZ este setată pentru procesul copil; nu se modifică fusul sistemului, registry-ul sau DLL-urile.
- Funcționare în fundal — o singură autorizație UAC la instalare, task cu privilegii înalte, fereastra se ascunde în tavă.
- Actualizări automate semnate — verificare GitHub Releases, descărcare, verificare semnătură, instalare și repornire.

## Pornire rapidă

### 1. Instalare

Descarcă ProxyGuard_0.5.3_x64-setup.exe de pe Releases și confirmă UAC. Aceasta este singura autorizare de administrator.

### 2. Țara permisă

Alege țara de ieșire permisă în panou (implicit US). Un IP în afara listei este considerat excepție.

### 3. Înregistrarea programelor

Pornește o dată Codex sau Claude și căile sunt memorate. Adaugă alte programe prin „Răsfoiește” sau cale manuală.

### 4. Pornire cu fusul ieșirii

După stabilizarea ieșirii, butonul devine disponibil. Detalii în principiul de funcționare.

| Comutator | Funcție |
| --- | --- |
| Blocare la întrerupere | Scrie o regulă de blocare când ieșirea nu este permisă sau nu poate fi confirmată; o șterge după recuperare. |
| Pornire cu fus orar | Permite pornirea programului prin ProxyGuard cu fusul orar al ieșirii. |

## Principiu de funcționare

Determinarea ieșirii — la 5 secunde se cere IP de la api.ipify.org; țara și fusul IANA de la ipwho.is doar când IP-ul se schimbă. Două eșecuri consecutive înseamnă blocare.

Stabilitate — pornirea cu fus orar este permisă doar după trei detectări consecutive ale aceluiași IP într-o țară permisă. Contorul se resetează la schimbarea IP-ului.

Fusul orar — se setează doar TZ pentru procesul copil (timezone.id de la ipwho.is sau fusul principal al țării). Pornire prin runas /trustlevel:0x20000 fără moștenirea drepturilor de administrator.

Ciclul de viață — închiderea ferestrei o ascunde în tavă; „Ieșire” oprește protecția, dar regulile rămân până la pornirea următoare. La dezinstalare se șterg mai întâi regulile.

## Actualizare automată

Din 0.5.2 aplicația verifică silențios actualizările la pornire și are un buton în panou. Actualizarea descarcă, verifică semnătura minisign, instalează și repornește.

Sursa: github.com/bliessKX/proxyguard/releases/latest/download/latest.json. Instalarea este declanșată de daemonul privilegiat; hook-ul NSIS recreatează taskul. Regulile rămân în timpul actualizării (fail-closed).

- [CHANGELOG](../CHANGELOG.md) · [English](README.en.md) · [简体中文](../README.md)

## Întrebări frecvente

<details>
<summary>Pot actualiza de la 0.5.0?</summary>

Nu. 0.5.0 nu are actualizator; instalează 0.5.3 manual o dată.

</details>

<details>
<summary>Protecția continuă după închiderea ferestrei?</summary>

Da. Fereastra se ascunde doar în tavă; „Ieșire” oprește daemonul.

</details>

<details>
<summary>Fusul orar schimbă IP-ul?</summary>

Nu. Se setează doar TZ pentru procesul copil; IP-ul real rămâne.

</details>

<details>
<summary>De ce nu se blochează Claude Code (node.exe)?</summary>

Blocarea se face după calea exe; CLI-ul prin node.exe nu poate fi identificat.

</details>

<details>
<summary>Unde sunt setările?</summary>

În guard.json din AppData; actualizarea nu le șterge.

</details>

## Contribuție

Raportează problemele în Issues și îmbunătățește codul în Pull Requests. Înainte de trimitere: rulează npm run build, testează instalarea/dezinstalarea/actualizarea pe Windows și nu commita cheia privată.

## Renunțare la răspundere

Proiectul este pentru gestionarea legală a configurației și diagnosticarea rețelei. Folosește-l conform regulilor și termenilor serviciilor vizate. Autorul nu garantează potrivirea și nu oferă licențe terțe.

## Licență

Proiectul este sub[licența MIT](../LICENSE).
