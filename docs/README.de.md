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

**Netzwerkleitplanken auf Programmebene, wenn Exits abnormal sind. **

ProxyGuard ist ein Windows-Desktop-Daemon. Es erkennt kontinuierlich das Exportland des lokalen öffentlichen Netzwerks. Sobald festgestellt wird, dass der Export nicht innerhalb des zulässigen Bereichs liegt (normalerweise aufgrund einer VPN-Trennung oder eines Erkennungsfehlers), schreibt es sofort ausgehende Blockierungsregeln der Windows-Firewall für das angegebene Zielprogramm und zeigt eine Eingabeaufforderung an. Nach der Wiederherstellung des Exports werden die Regeln automatisch widerrufen und das Programm wird wieder mit dem Internet verbunden.

`codex.exe` und `claude.exe` sind standardmäßig geschützt. Ab 0.5.0 kann jeder `.exe` hinzugefügt werden und es wird ein „Start der Zeitzonenkonsistenz“ bereitgestellt. Ab 0.5.2 werden automatische Updates mit Signaturprüfung unterstützt.

> [!IMPORTANT]
> Dies ist eine Fail-Closed-Leitplanke auf **Programmebene**, kein Zero-Leakage-Schalter auf Kernelebene. Das Erkennungsintervall beträgt 5 Sekunden, das Schreiben von Regeln dauert einige Zeit und bestehende Verbindungen werden möglicherweise nicht sofort unterbrochen. Bitte lesen Sie vor der Verwendung die bekannten Grenzen.

---

## Funktionen

- **Ausgangsüberwachung und automatische Blockierung** – Erkennen Sie alle 5 Sekunden die Export-IP des öffentlichen Netzwerks und fragen Sie das Land nur ab, wenn sich die IP ändert. Erfolgt der Export nicht aus einem zugelassenen Land oder kann er nicht zweimal hintereinander bestätigt werden, wird er als Fehlschlag gewertet und das Zielprogramm gesperrt.
- **Firewallregeln auf Programmebene** - Schreiben Sie ausgehende Blockierungsregeln für `codex.exe`, `claude.exe` und optionale Programme entsprechend dem Pfad der ausführbaren Datei; Löschen Sie sie automatisch, nachdem der Export wiederhergestellt wurde, um eine „einheitliche“ Netzwerkunterbrechung zu vermeiden.
- **Selbst ausgewähltes Zielprogramm** - Fügen Sie beliebige `.exe` über die Dateiauswahl, die Liste laufender Prozesse oder manuelle Eingabe hinzu. Jedes Programm kann unabhängig voneinander „Blockieren bei Verbindungstrennung“ und „Zeitzonentarnung beim Start“ umschalten.
- **Zeitzonenkonsistenter Start** – Nachdem der Ausgang stabil ist, wird beim Starten des Zielprogramms über ProxyGuard nur die Umgebungsvariable `TZ` für seinen untergeordneten Prozess festgelegt, sodass die lokale Zeitzone mit dem Standort der Ausgangs-IP übereinstimmt. Ändert nicht die Systemzeitzone, fügt keine DLLs ein und schreibt den Netzwerkverkehr nicht neu.
- **Low Interference Permanent** – Einmalige UAC-Autorisierung während der Installation, die im Hintergrund durch die geplante Aufgabe mit den höchsten Berechtigungen ausgeführt wird; Wenn Sie das Fenster schließen, wird es nur im Fach ausgeblendet.
- **Automatische Signaturaktualisierung** – Beginnen Sie mit der stillen Überprüfung von GitHub-Releases. Sobald eine neue Version gefunden wurde, können Sie sie mit einem Klick herunterladen, überprüfen, installieren und neu starten. Während des Upgrades im Fail-Closed-Modus bleiben.

## Schnellstart

### 1. Installation

Laden Sie `ProxyGuard_0.5.2_x64-setup.exe` von [Releases] (https://github.com/bliessKX/proxyguard/releases/latest) herunter und führen Sie es aus. Klicken Sie im UAC-Popup-Fenster auf „Ja“. Dies ist die einzige Administratorberechtigung, die zum Schreiben von Firewall-Regeln und zum Registrieren geplanter Autostart-Aufgaben erforderlich ist.

Nach Abschluss der Installation wird der Daemon-Prozess automatisch ausgeführt und das Taskleistensymbol bleibt dauerhaft.

> Benutzer, die 0.5.0 installiert haben: 0.5.0 **verfügt nicht über einen integrierten Updater**, installieren Sie 0.5.2 bitte einmal manuell, dann wird es automatisch aktualisiert. Durch die Deinstallation der alten Version geht die Konfiguration nicht verloren (`guard.json` befindet sich in AppData).

### 2. Erlaubte Exportländer festlegen

Wählen Sie im Panel „Zulässige Exportländer“ (Standard `US`). Wenn die Ausgangs-IP nicht in dieser Liste enthalten ist, gilt dies als Ausnahme.

### 3. Zielprogramm registrieren

Sobald Sie Codex oder Claude starten, werden die Programmpfade automatisch registriert und die Blockierungsregeln werden dann wirksam, auch wenn sie nicht ausgeführt werden.

Wenn Sie andere Programme schützen müssen, gehen Sie im Bereich „Zielprogramm“ wie folgt vor:

- Klicken Sie auf **Durchsuchen...**, um exe auszuwählen;
- Oder klicken Sie auf **Aus laufenden Prozessen auswählen**, filtern Sie und klicken Sie;
- Oder geben Sie den vollständigen Pfad direkt ein und drücken Sie die Eingabetaste.

Jedes optionale Programm kann unabhängig eingestellt werden:

| Schalter | Funktion |
| --- | --- |
| Blockieren, wenn die Netzwerkverbindung getrennt ist | Schreiben Sie die ausgehende Firewall-Blockierungsregel, wenn der Export nicht aus einem zulässigen Land erfolgt (oder nicht bestätigt werden kann); Es wird nach der Wiederherstellung automatisch gelöscht. Durch Ausschalten des Schalters oder Entfernen des Programms werden dessen Regeln sofort widerrufen. |
| Time Zone Masquerade Launch | Ermöglicht den Start des Programms mit der Exit-Zeitzone über ProxyGuard. |

Die eingebauten `codex.exe` / `claude.exe` sind immer blockiert und können nicht entfernt werden. Der Pfad muss ein vorhandener absoluter Pfad `.exe` sein und darf keine Zeichen wie `" % & | < > ^ !` enthalten, die die Befehlszeile beschädigen.

### 4. (Optional) Starten Sie das Programm mit der Ausgangszeitzone

Nachdem die Bestimmung der Exportstabilität bestanden wurde, zeigt das Panel „Zeitzonentarnung bereit“ an. Zu diesem Zeitpunkt kann die Schaltfläche „Mit xxx starten“ verwendet werden, um das Zielprogramm zu starten. Einzelheiten finden Sie im Funktionsprinzip.

## Funktionsprinzip

**Exportermittlung. ** Fordern Sie alle 5 Sekunden `api.ipify.org` an, um die öffentliche IP zu erhalten. Fordern Sie `ipwho.is` nur auf, das Land und die IANA-Zeitzone abzufragen, wenn sich die IP ändert. Wenn das Exportland nicht in der Liste der zulässigen Exporte aufgeführt ist oder die Abfrage zweimal hintereinander fehlschlägt, werden sofort ausgehende Blockierungsregeln der Windows-Firewall für das Zielprogramm geschrieben. Die Regeln werden nach der Wiederherstellung automatisch gelöscht. GeoIP ist eine Datenbankzuordnung, nicht dasselbe wie ein physischer Standort.

**Stabilität exportieren. ** Die Zeitzonenkonsistenz wird erst aktiviert, nachdem die Export-IP desselben zulässigen Landes dreimal hintereinander erkannt wurde. Der Zähler wird zurückgesetzt, wenn der ausgehende Datenverkehr außerhalb des zulässigen Bereichs liegt, die Erkennung fehlschlägt oder sich die IP ändert.

**Zeitzonenkonsistenz aktiviert. ** Wenn Sie das Zielprogramm über ProxyGuard starten, legen Sie nur die Umgebungsvariable `TZ` für den Unterprozess fest. Der Wert ist die Zeitzone, in der sich die Exit-IP befindet (`timezone.id` von `ipwho.is`; wenn sie fehlt, wird auf die Hauptzeitzone des Landes zurückgegriffen, z. B. USA → `America/New_York`). Der Daemon läuft mit den höchsten Privilegien, sodass das Zielprogramm mit `runas /trustlevel:0x20000` (grundlegende Benutzerrechte) gestartet wird und keine Administratorrechte erbt; Es wird bei einem Fehler nicht stillschweigend auf den privilegierten Start zurückgreifen. Programme, die nach den IP-Änderungen gestartet wurden, werden nicht passiv geändert und in der Liste wird der Vermerk „Exit wurde geändert und muss neu gestartet werden“ angezeigt.

**Lebenszyklus. ** Durch das Schließen des Fensters wird es einfach in der Taskleiste ausgeblendet und der Daemon läuft weiter. Durch das „Verlassen“ des Fachs wird die Überwachung beendet, die geschriebenen Blockierungsregeln bleiben jedoch erhalten, bis die Neubestimmung das nächste Mal gestartet wird. Bei der Deinstallation löscht das Installationsprogramm zunächst alle von diesem Programm erstellten Firewall-Regeln und löscht dann geplante Aufgaben.

## Automatisches Update

Ab 0.5.2 sucht die Anwendung beim Start stillschweigend nach Updates. Sie können auch manuell oben im Bedienfeld auf „Nach Updates suchen“ klicken. Nachdem Sie die neue Version entdeckt haben, klicken Sie auf „Jetzt aktualisieren“, um den Download, die Signaturüberprüfung, die Installation und den Neustart automatisch abzuschließen.

- Update-Quelle: `https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- Verwenden Sie die Minisign-Signaturüberprüfung des Tauri Updaters. Der öffentliche Schlüssel ist in `src-tauri/tauri.conf.json` erstellt.
– Die Update-Installation wird durch den erhöhten Daemon-Prozess ausgelöst, der NSIS-Hook wird neu erstellt und die geplante Aufgabe wird sofort gestartet; Die Firewall-Regeln bleiben während des Upgrades intakt (Fail-Closed) und das Fenster „Deinstalliert, aber ungeschützt“ wird nicht verlassen.

Der Betreuer veröffentlicht eine neue Version: Ändern Sie synchron die drei Versionsnummern `package.json`, `src-tauri/tauri.conf.json` und `src-tauri/Cargo.toml`, konfigurieren Sie das GitHub Actions Secret `TAURI_SIGNING_PRIVATE_KEY` und übertragen Sie dann das Kleinbuchstaben-Tag `vX.Y.Z`. CI signiert und lädt `.exe`, `.sig` und `latest.json` hoch. Der private Schlüssel muss offline gesichert werden und darf **niemals an das Warehouse übermittelt werden**.

## Dokumentation

- [Update-Verlauf (CHANGELOG)](../CHANGELOG.md) – Der vollständige Text der ursprünglichen README-Datei mit der detaillierten Beschreibung und den Änderungen jeder Version von 0.3.0 / 0.4.0 / 0.5.0 / 0.5.2
- [Mehrsprachiges Dokument](README.md) – Übersetzung in 23 Sprachen, darunter Englisch, traditionelles Chinesisch und Japanisch
- Aus dem Quellcode erstellen
- bekannte Grenzen

### Aus dem Quellcode erstellen

Erfordert Windows, Node.js LTS, Rust (MSVC-Toolchain), Microsoft C++ Build Tools und WebView2 Runtime.

```powershell
npm install
npx tauri icon .\app-icon.png   # 首次构建前生成 src-tauri/icons，源码包未包含图标
npm run desktop:build           # 产物位于 src-tauri\target\release\bundle\nsis\
```

Generieren Sie den Signaturschlüssel lokal und erstellen Sie ihn mit der Signatur:

```powershell
npx tauri signer generate -w ~/.tauri/proxyguard.key --ci
$env:TAURI_SIGNING_PRIVATE_KEY = (Get-Content ~/.tauri/proxyguard.key -Raw)
npm run desktop:build
```

### Bekannte Grenzen

- **Kein Zero-Leak-Kernel-Level-Schalter. ** Es gibt ein 5-Sekunden-Intervall für die Erkennung und das Schreiben von Regeln dauert Hunderte von Millisekunden. Während dieser Zeit kann der Verkehr passieren. Die aufgebaute TCP-Verbindung wird in der Regel erst wirksam, wenn sie wiederhergestellt wird.
- **Block nach Programmpfad. ** Nur der registrierte Exe-Body kann überschrieben werden. Wenn Claude Code die CLI (npm-Installationsmethode) mit `node.exe` ausführt, kann sie nicht korrekt blockiert werden; Wenn der Unterprozess der Claude-Desktopversion unterschiedliche Pfade hat, wird er nicht überschrieben.
- **Was erkannt wird, ist der lokale Systemexit**, nicht der tatsächliche Exit jedes Prozesses. Wenn das Zielprogramm das Systemrouting umgeht (z. B. mit einem eigenen Proxy ausgestattet ist), können die Erkennungsergebnisse nicht seinen tatsächlichen Ausgang darstellen.
- **Zeitzonentarnung kann nur die Zeitzone tarnen, nicht jedoch die IP. ** Das Zielprogramm verwendet weiterhin die echte Exit-IP. Dieses Projekt fungiert weder als HTTPS-Vermittler, noch ändert es die regionalen Beurteilungsregeln des Zieldienstes und garantiert nicht, dass eine Regionsprüfung bestanden wird.
- **`TZ` wird nicht von allen Programmen erkannt. ** Node.js, Python, Go und die meisten plattformübergreifenden Programme lesen es; Native Programme, die die Windows-API direkt aufrufen, oder einige Chromium/Electron-Programme ignorieren es. Wird nur wirksam, wenn es über ProxyGuard gestartet wird.
- **Für die Ausführung sind Administratorrechte erforderlich. ** Beim Start als normaler Benutzer schlägt das Schreiben in die Firewall fehl und die Schnittstelle zeigt einen Fehler an und wird nicht fälschlicherweise als blockiert gemeldet.
- **Dienste Dritter. ** Öffentliche IP- und Länder-/Zeitzonenabfragen werden jeweils an `api.ipify.org` und `ipwho.is` gesendet; Bitte bestätigen Sie die Unternehmensrichtlinien, bevor Sie sie auf verwalteten Geräten verwenden.
– Dieses Tool ändert weder WDAC, Defender noch andere Systemsicherheitsrichtlinien.

## Schnittstellenvorschau

| Unter Erkennung | Veröffentlichung | Trennen |
| --- | --- | --- |
| <img src="https://github.com/user-attachments/assets/0e37858d-1d69-4dd6-b1eb-e6093a2bf8a4" alt="检测中" width="420" /> | <img src="https://github.com/user-attachments/assets/f5079db3-a953-4584-9434-a560ad793ae3" alt="放行" width="420" /> | <img src="https://github.com/user-attachments/assets/df563efb-c394-4736-b8c6-131ecfc11f0c" alt="断开" width="420" /> |

## FAQ

<details>
<summary>Kann 0.5.0 automatisch auf 0.5.2 aktualisiert werden?</summary>

Nein. 0.5.0 verfügt nicht über einen integrierten Updater. Bitte installieren Sie 0.5.2 einmal manuell. Danach wird automatisch nach Updates gesucht. Versionen ab 0.5.2 unterstützen automatische Updates.

</details>

<details>
<summary>Ist es nach dem Schließen des Fensters noch geschützt?</summary>

In. Durch das Schließen des Fensters wird es einfach in der Taskleiste ausgeblendet und der Daemon erkennt und verwaltet weiterhin Firewall-Regeln. Die Wache wird nur durch „Beenden“ im Tray-Menü gestoppt, die geschriebenen Regeln bleiben jedoch bis zum nächsten Start zur erneuten Beurteilung erhalten.

</details>

<details>
<summary>Ändert die -Zeitzonenmaskierung meine IP- oder Servicebereichsbestimmung?</summary>

Gewohnheit. Es legt nur die Umgebungsvariable `TZ` für den untergeordneten Zielprozess fest, um die lokale Zeitzone mit der Exit-IP in Einklang zu bringen. Die tatsächliche Export-IP bleibt unverändert und etwaige regionale Regeln auf der Serverseite werden nicht geändert. Bitte bestätigen Sie die Nutzungsbedingungen des Zieldienstes selbst.

</details>

<details>
<summary>Warum wird Claude Code (node.exe) nicht blockiert?</summary>

ProxyGuard blockiert nach Pfad der ausführbaren Datei. Der von npm installierte Claude-Code läuft als `node.exe` und kann nicht genau identifiziert werden; Um andere Node-Programme nicht versehentlich zu beschädigen, wird dieses Projekt `node.exe` nicht global blockieren. Wenn Sie Schutz benötigen, verwenden Sie bitte die Desktop-Version mit einem unabhängigen Exe-Pfad oder fügen Sie die entsprechende Exe selbst hinzu.

</details>

<details>
<summary>Ist das -Update sicher? Muss ich es manuell herunterladen?</summary>

Nachdem Sie die neue Version entdeckt haben, klicken Sie auf „Jetzt aktualisieren“, um sie herunterzuladen, zu überprüfen, zu installieren und automatisch neu zu starten. Update-Pakete werden mit Minisign signiert und der öffentliche Schlüssel ist in die App integriert; Nicht übereinstimmende Signaturen verweigern die Installation. `.sig` und `latest.json` werden vom Updater automatisch verwendet und erfordern keinen manuellen Download.

</details>

<details>
<summary>Muss ich weiterhin mit Administratorrechten ausführen?</summary>

Autorisieren Sie es einfach einmal während der Installation. Das Schreiben der Firewall und der automatische Start werden von den geplanten Aufgaben mit den höchsten Berechtigungen ausgeführt, und die Benutzerkontensteuerung wird nicht mehr während des täglichen Betriebs ausgelöst. Das Zielprogramm wird mit grundlegenden Benutzerrechten über `runas /trustlevel:0x20000` gestartet und erbt keine Administratorrechte.

</details>

<details>
<summary>Geht die -Konfiguration verloren?</summary>

Nein. `guard.json` wird in AppData gespeichert und wird durch ein Upgrade, eine Deinstallation und eine Neuinstallation nicht gelöscht. Konfigurationen ab 0.4.0 können ohne Migration direkt von 0.5.x gelesen werden.

</details>

## Mitmachen

Sie können gerne über [Issues] (https://github.com/bliessKX/proxyguard/issues) Probleme melden oder Vorschläge machen oder den Code und die Dokumentation über [Pull Requests] (https://github.com/bliessKX/proxyguard/pulls) verbessern.

Bitte bestätigen Sie vor dem Absenden:

- `npm run build` bestanden;
- Bei Änderungen, die Firewall-Regeln, geplante Aufgaben oder Installations-Hooks betreffen, führen Sie bitte den eigentlichen Installations-/Deinstallations-/Upgrade-Test unter Windows durch;
– Übertragen Sie den signierenden privaten Schlüssel nicht mit der lokalen IDE-Konfiguration.

Bitte beginnen Sie bei der Übersetzung des Dokuments mit [docs/README.en.md](README.en.md) oder dieser Datei und achten Sie dabei auf eine konsistente Kapitelstruktur.

## Haftungsausschluss

Dieses Projekt wird nur für das Konfigurationsmanagement des Rechtssystems, die Diagnose von Netzwerkfehlern und die Entwicklung persönlicher Tools verwendet. Bitte verwenden Sie es auf konforme Weise und bestätigen Sie selbst das Zielprogramm und die Servicebedingungen. Der Autor übernimmt keine Garantie dafür, dass dieses Tool für ein bestimmtes Szenario geeignet ist, und ist auch nicht für Verluste verantwortlich, die durch die Verwendung dieses Tools entstehen.

Dieses Projekt stellt keine Lizenzen, Schlüssel oder Aktivierungsrechte für Software von Drittanbietern bereit und fördert auch nicht die Umgehung der regionalen Beschränkungen oder Autorisierungsmechanismen des Dienstanbieters. Informationen zu den Grenzen des verantwortungsvollen Umgangs finden Sie unter Bekannte Grenzen.

## Lizenz

Dieses Projekt ist unter der [MIT-Lizenz] (../LICENSE) lizenziert.
