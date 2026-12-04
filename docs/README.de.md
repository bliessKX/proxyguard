# ProxyGuard — Programmbezogener Netzwerkschutz bei fehlerhaftem Exit

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard ist ein Windows-Hintergrunddienst. Alle 5 Sekunden prüft er das öffentliche Exit-Land. Liegt es nicht auf der Erlaubnisliste (meist wegen getrenntem VPN) oder lässt es sich nicht bestimmen, schreibt er Windows-Firewall-Regeln zum Blockieren ausgehender Verbindungen für die Zielprogramme und zeigt eine Meldung. Nach Wiederherstellung werden die Regeln automatisch entfernt. Seit 0.5.1 werden signierte automatische Updates unterstützt.

## 快速入门 / Quick start

1. Laden Sie `ProxyGuard_0.5.1_x64-setup.exe` von [Releases](https://github.com/bliessKX/proxyguard/releases/latest) herunter und bestätigen Sie die UAC-Abfrage.
2. Wählen Sie im Panel das erlaubte Exit-Land (Standard: US).
3. Starten Sie Codex / Claude einmal, oder fügen Sie unter „Ziele" eine beliebige `.exe` hinzu.

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
